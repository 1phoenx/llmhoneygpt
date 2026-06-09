var g_AudioDetectSenSlider = null;    //音频异常侦测滑动条
var g_SoundIntensitySilder = null;    //声音强度阈值滑动条
var m_iTimeInterval = 1000;   //获取当前声音强度间隔
var m_iAudioTimer = -1;  //侦测时钟
var g_oWaveBar = null;     //波动绘制对象
//获取音频灵敏度和强度能力
var iSenMin = 1;
var iSenMax = 100;
var iInMin = 0;
var iInMax = 100;

/*************************************************
 Function:        AudioBeforeLeave
 Description:    离开时需要调用下，关闭音频侦测时钟
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function AudioBeforeLeave() {
	StopWave();
	if (g_oWaveBar != null) {
		delete g_oWaveBar;
		g_oWaveBar = null;
	}
}

/*************************************************
 Function:        AudioDetection
 Description:    生成音频异常报警类
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function AudioDetection() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(AudioDetection);
pr(AudioDetection).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/audiodectect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		async:false,
		timeout:15000,
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}

			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				async:true,
				timeout:15000,
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "AudioDetect"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);

					CreateAlarmOutputList(g_iAlarmOutNum); 			//列出触发报警输出通道
					
					tabsCheck(Event.tabs); //调整下tabs高度
					
					setTimeout("AudioDetectInit()", 10);  //解决IE6、7刷新无法绘制画布问题
					autoResizeIframe();
				}
			});
		}
	});
}

/*************************************************
 Function:        AudioDetectInit
 Description:    初始化音频侦测
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function AudioDetectInit() {
	//生成绘制波动对象
	if (null == g_oWaveBar) {
		g_oWaveBar = new WaveBar();
	} else {
		delete g_oWaveBar;
		g_oWaveBar = null;
		g_oWaveBar = new WaveBar();
	}

	$.ajax({  //灵敏度
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/AudioDetection/channels/1/capabilities",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			iSenMin = parseInt($(xmlDoc).find("sensitivityLevel").eq(0).attr("min"), 10);
			iSenMax = parseInt($(xmlDoc).find("sensitivityLevel").eq(0).attr("max"), 10);
			iInMin = parseInt($(xmlDoc).find("mutationThreshold").eq(0).attr("min"), 10);
			iInMax = parseInt($(xmlDoc).find("mutationThreshold").eq(0).attr("max"), 10);
		}
	});
	//初始化灵敏度滑动条
	if ($("#dvAudioDetectSen").html() == "" || g_AudioDetectSenSlider === null) {
		g_AudioDetectSenSlider = new neverModules.modules.slider({targetId:"dvAudioDetectSen",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:iSenMin,
				max:iSenMax,
				boxCss:"boxBar1",
				bBox:true
			});
		g_AudioDetectSenSlider.create();
	}

	if ($("#dvIntensitySilder").html() == "" || g_SoundIntensitySilder === null) {  //强度
		//声音强度阈值0~100
		g_SoundIntensitySilder = new neverModules.modules.slider({targetId:"dvIntensitySilder",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:iInMin,
				max:iInMax,
				boxCss:"boxBar1",
				bBox:true
			});

		g_SoundIntensitySilder.create();
		g_SoundIntensitySilder.onchange = function () {
			ChangeAudioLevel(g_SoundIntensitySilder.getValue());
		};
	}
	getAudioDetectInfo();  //获取参数

	try {
		g_oWaveBar._ChangeLevel(g_SoundIntensitySilder.getValue()); //改变水平线
	} catch (ex) {
	}
	StartWave(); //开启获取当前声音强度时钟
}
/*************************************************
 Function:        getAudioDetectInfo
 Description:    获取音频侦测信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getAudioDetectInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/AudioDetection/channels/1";
	$.ajax({
		type: "GET",
		url: szURL,
		async: false,
		beforeSend: function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function (xmlDoc, textStatus, xhr) {
			var oAudio = $(xmlDoc).find("audioInputException").eq(0);
			var oIntensity = $(xmlDoc).find("soundIntensityMutation").eq(0);
			$("#inEnableAudioDetect").prop("checked", oAudio.find('enabled').eq(0).text() == "true" ? true : false);
			$("#chEnableSoundIntensity").prop("checked", oIntensity.find("enabled").eq(0).text() == "true" ? true : false);
			//灵敏度
			g_AudioDetectSenSlider.wsetValue(parseInt(oIntensity.find("sensitivityLevel").eq(0).text(), 10));
			//强度
			g_SoundIntensitySilder.wsetValue(parseInt(oIntensity.find("mutationThreshold").eq(0).text(), 10));
		},
		error: function (xhr, textStatus, errorThrown) {
			$("#inEnableAudioDetect").prop("checked", false);
			$("#chEnableSoundIntensity").prop("checked", false);
			g_AudioDetectSenSlider.wsetValue(iSenMin);
			g_SoundIntensitySilder.wsetValue(iInMin);
		}
	});
	GetAudioDetectLink();  //获取联动信息
	GetAudioDetectSchedule();
}
/*************************************************
 Function:        GetAudioDetectLink
 Description:    获取音频异常侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetAudioDetectLink() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/triggers/audioexception-1";
	$.ajax({
			type:"GET",
			url:szURL,
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				$("#MoveEmail").prop("checked", false);
				$("#MoveSoundAlarm").prop("checked", false);
				$("#MoveMonitorAlarm").prop("checked", false);
				$("#MoveUpload").prop("checked", false);

				if (xmlDoc != null) {
					var iMethodNum = $(xmlDoc).find("notificationMethod").length;
					for (i = 0; i < iMethodNum; i++) {//报警输入联动信息
						if ("email" == $(xmlDoc).find('notificationMethod').eq(i).text()) {
							$("#MoveEmail").prop("checked", true);
						}
						if ("beep" == $(xmlDoc).find('notificationMethod').eq(i).text()) {
							$("#MoveSoundAlarm").prop("checked", true);
						}
						if ("center" == $(xmlDoc).find('notificationMethod').eq(i).text()) {
							$("#MoveUpload").prop("checked", true);
						}
						if ("monitorAlarm" == $(xmlDoc).find('notificationMethod').eq(i).text()) {
							$("#MoveMonitorAlarm").prop("checked", true);
						}
						/*if("FTP" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {  //不支持上传FTP
						 $("#MoveFTP").prop("checked",true);
						 }*/
					}
					var iAnalogOutPut = $(xmlDoc).find("outputIOPortID").length;
					for (j = 0; j < iAnalogOutPut; j++) {
						var szNo = $(xmlDoc).find("outputIOPortID").eq(j).text();
						$("#AlarmOutputCheckboxChanO-" + szNo).prop("checked", true);
					}
					CheackAlarmOutputAllSel();    //检查报警输出通道是否全选
					//触发录像通道
					var iAnalogRecord = $(xmlDoc).find('videoInputID').length;
					if (iAnalogRecord > 0) {
						$("#TriggerRecordCheckboxChan1").prop("checked", true);
					}

				}
			},
			error:function (xhr, textStatus, errorThrown) {
				GetAudioDetectSchedule();
			}
		});
}

/*************************************************
 Function:        GetAudioDetectSchedule
 Description:    获取音频异常侦测布防时间
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetAudioDetectSchedule() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/schedules/audioDetections";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//清空时间计划表
			for (var i = 0; i < 8; i++) {
				for (var j = 0; j < 8; j++) {
					m_szWeek[i][j][0] = "00:00:00";
					m_szWeek[i][j][1] = "00:00:00";
				}
			}
			var xmlScheduleDoc = $(xmlDoc).find('Schedule').eq(0);

			if (xmlScheduleDoc != null) {
				//按能力数量隐藏和显示
				var iMaxSize = $(xmlScheduleDoc).find("TimeBlockList").eq(0).attr("size");
				if (iMaxSize != undefined) {
					iMaxSize = parseInt(iMaxSize, 10);
				} else {
					iMaxSize = 4;
				}
				var aTimeRanges = $("#TimeScheduleEdit").find(".scheduleeditdiv").eq(0).find("tr");
				for (var k = 1; k <= 8; k++) {
					if (k <= iMaxSize) {
						aTimeRanges.eq(k).show();
					} else {
						aTimeRanges.eq(k).hide();
					}
				}

				for (var i = 0; i < $(xmlScheduleDoc).find('dayOfWeek').length; i++) {
					var dayofWeek = $(xmlScheduleDoc).find('dayOfWeek').eq(i).text();
					for (var j = 0; j < 8; j++) {
						if (m_szWeek[dayofWeek - 1][j][0] == '00:00:00' && m_szWeek[dayofWeek - 1][j][1] == '00:00:00') {
							m_szWeek[dayofWeek - 1][j][0] = $(xmlScheduleDoc).find('TimeRange').eq(i).children('beginTime').eq(0).text();
							m_szWeek[dayofWeek - 1][j][1] = $(xmlScheduleDoc).find('TimeRange').eq(i).children('endTime').eq(0).text();
							break;
						}
					}
				}
			}

			InitDrawSchedule();
		},
		error:function (xhr, textStatus, errorThrown) {
			//alert(m_szError400);
			return;
		}
	});
}
/*************************************************
 Function:        EnabledScheduleBtn
 Description:    是否启用计划录像按钮
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function EnabledScheduleBtn() {
	if ($("#chEnableSoundIntensity").prop("checked") || $("#inEnableAudioDetect").prop("checked")) { //启用
		$("#ScheduleEditBtn").prop("disabled", false);
	} else {
		$("#ScheduleEditBtn").prop("disabled", true);
	}
}
/*************************************************
 Function:        setAudioDetectInfo
 Description:    设置音频异常报警信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function setAudioDetectInfo() {
	SetAudioLink();
}
/*************************************************
 Function:        SetAudioDectSchedule
 Description:    设置音频异常侦测布防时间
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetAudioDectSchedule() {
	var xmlDoc = CreateScheduleDoc("audioexception", "", "");
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/schedules/audioDetections";
	$.ajax({
		type:"PUT",
		url:szURL,
		data:xmlDoc,
		async:false,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			SaveState(xhr);
		},
		error:function (xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        SetAudioLink
 Description:    设置音频异常侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetAudioLink() {
	var xmlDoc = CreateLinkDoc("audioexception");
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/triggers/audioexception-1";
	$.ajax({
			type:"PUT",
			url:szURL,
			data:xmlDoc,
			async:false,
			processData:false,
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				var szXml = "<?xml version='1.0' encoding='UTF-8'?><AudioDetection><id>1</id><audioInputException><enabled>" + $("#inEnableAudioDetect").prop("checked").toString() + "</enabled></audioInputException><soundIntensityMutation><enabled>" + $("#chEnableSoundIntensity").prop("checked").toString() + "</enabled><sensitivityLevel>" + g_AudioDetectSenSlider.getValue() + "</sensitivityLevel><mutationThreshold>" + g_SoundIntensitySilder.getValue() + "</mutationThreshold></soundIntensityMutation></AudioDetection >";
				var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/AudioDetection/channels/1";
				var xmlDoc = parseXmlFromStr(szXml);
				$.ajax({
					type:"PUT",
					url:szURL,
					data:xmlDoc,
					async:false,
					processData:false,
					beforeSend:function (xhr) {
						xhr.setRequestHeader("If-Modified-Since", "0");
						xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
					},
					success:function (xmlDoc, textStatus, xhr) {
						SetAudioDectSchedule();
					},
					error:function (xhr, textStatus, errorThrown) {
						SaveState(xhr);
					}
				});
			},
			error:function (xhr, textStatus, errorThrown) {
				SaveState(xhr);
			}
		});
}
/*************************************************
 Function:        DeleteAudioDectLink
 Description:    删除音频异常侦测联动
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function DeleteAudioDectLink() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/triggers/audioexception-1";
	$.ajax({
		type:"DELETE",
		url:szURL,
		async:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			if ("1" == $(xmlDoc).find('statusCode').eq(0).text()) {
				m_bLinkDelete = true;
			} else {
				m_bLinkDelete = false;
			}
		},
		error:function (xhr, textStatus, errorThrown) {
			if (xhr.status == 403) {
				m_b403Error = true;
			} else {
				m_bNetAbnormal = true;
			}
		}
	});
}

/*************************************************
 Function:        getCurSoundIntensity
 Description:    获取音频侦测实时信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getCurSoundIntensity() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/AudioDetection/channels/1/status";
	var iSoundIntensity = iInMin; //默认强度给最小值
	$.ajax({
		type:"GET",
		url:szURL,
		async:true,
		timeout:3000, //3s超时
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			iSoundIntensity = parseInt($(xmlDoc).find("audioStrength").eq(0).text(), 10);
			g_oWaveBar._AddEntry(iSoundIntensity);  //绘制波动条
		},
		error:function (xhr, textStatus, errorThrown) {
			//失败了则需要停止掉
			StopWave();
		}
	});
}


/*************************************************
 Function:        ChangeAudioLevel
 Description:    改变声音强度阈值
 Input:            iData
 Output:            无
 return:            无
 *************************************************/
function ChangeAudioLevel(iData) {
	if (g_oWaveBar == null) {
		return;
	}
	if (m_iAudioTimer != -1) {
		StopWave();
		try {
			g_oWaveBar._ChangeLevel(iData);
		} catch (ex) {
			return;
		}
		StartWave();
	} else {
		try {
			g_oWaveBar._ChangeLevel(iData);
		} catch (ex) {
			return;
		}
	}
}

/*************************************************
 Function:        StartWave
 Description:    开始绘制波动
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function StartWave() {
	StopWave();
	try {
		m_iAudioTimer = setInterval(function () {
			getCurSoundIntensity();
		}, m_iTimeInterval);
	} catch (ex) {
		return;
	}
}
/*************************************************
 Function:        StopWave
 Description:    停止绘制波动
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function StopWave() {
	if (m_iAudioTimer != -1) {
		clearInterval(m_iAudioTimer);
		m_iAudioTimer = -1;
	}
}