var m_szMoveDetectXmlStr = "";
var sliderImage1 = null;
var sliderCloseSens = null;
var sliderCloseObjSize = null;
var sliderDaySens = null;
var sliderDayObjSize = null;
var sliderNightSens = null;
var sliderNightObjSize = null;
var g_szMoveDetectInfo = null;

var g_iEventTimer = 0;
var g_iEventPreviewTimer = 0;

var Event = {
	tabs:null, // 保存事件配置页面的tabs对象引用
	beforeLeave:function (iTabIndex) {
		if (0 != g_iEventTimer) {
			clearTimeout(g_iEventTimer);
			g_iEventTimer = 0;
		}
		if (0 != g_iEventPreviewTimer) {
			clearTimeout(g_iEventPreviewTimer);
			g_iEventPreviewTimer = 0;
		}
		switch (iTabIndex) {
			case 8:  //音频异常节点需要
				AudioBeforeLeave();  //音频异常页面需要关闭时钟
				break;
			default:
				break;
		}
	}
	//bChecked: false  //是否已经检测过标签数量
};

var g_FaceDetectSenSlider = null;
var g_SceneChangeSenSlider = null;
/*************************************************
 继承，未完成，wuyang
 *************************************************/
function MotionDetection() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(MotionDetection);
pr(MotionDetection).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/movedetect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}
			$("#divHighLight").hide(); //受样式影响,动态分析默认显示，需要手动先隐藏

			//初始化灵敏度滑动条
			sliderImage1 = new neverModules.modules.slider({targetId:"MoveSensitive",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:20,
				min:0,
				max:100,
				boxCss:"boxBar3",
				bBox:true,
				hints:""
			});
			sliderImage1.create();
			sliderImage1.wsetValue(0);
			/*sliderImage1.onchange = function () {
				sliderImage1.setTitle(getNodeValue('laSensitivity') + ":" + sliderImage1.getValue());
			};*/
			//Close 灵敏度
			sliderCloseSens = new neverModules.modules.slider({targetId:"dvCloseMoveSensitive",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:1,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderCloseSens.create();
			sliderCloseSens.wsetValue(0);
			/*sliderCloseSens.onchange = function () {
				sliderCloseSens.setTitle(getNodeValue('laSensitivity') + ":" + sliderCloseSens.getValue());
			};*/
			//Close 占比
			sliderCloseObjSize = new neverModules.modules.slider({targetId:"dvCloseProportionSize",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:0,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderCloseObjSize.create();
			sliderCloseObjSize.wsetValue(0);
			/*sliderCloseObjSize.onchange = function () {
				sliderCloseObjSize.setTitle(getNodeValue('laProportionSize') + ":" + sliderCloseObjSize.getValue());
			};*/
			//Day 灵敏度
			sliderDaySens = new neverModules.modules.slider({targetId:"dvDayMoveSensitive",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:1,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderDaySens.create();
			sliderDaySens.wsetValue(0);
			/*sliderDaySens.onchange = function () {
				sliderDaySens.setTitle(getNodeValue('laSensitivity') + ":" + sliderDaySens.getValue());
			};*/
			//Day 占比
			sliderDayObjSize = new neverModules.modules.slider({targetId:"dvDayProportionSize",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:0,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderDayObjSize.create();
			sliderDayObjSize.wsetValue(0);
			/*sliderDayObjSize.onchange = function () {
				sliderDayObjSize.setTitle(getNodeValue('laProportionSize') + ":" + sliderDayObjSize.getValue());
			};*/
			//Night 灵敏度
			sliderNightSens = new neverModules.modules.slider({targetId:"dvNightMoveSensitive",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:1,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderNightSens.create();
			sliderNightSens.wsetValue(0);
			/*sliderNightSens.onchange = function () {
				sliderNightSens.setTitle(getNodeValue('laSensitivity') + ":" + sliderNightSens.getValue());
			};*/
			//Night 占比
			sliderNightObjSize = new neverModules.modules.slider({targetId:"dvNightProportionSize",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:0,
				max:100,
				boxCss:"boxBar2",
				bBox:true,
				hints:""
			});
			sliderNightObjSize.create();
			sliderNightObjSize.wsetValue(0);
			/*sliderNightObjSize.onchange = function () {
				sliderNightObjSize.setTitle(getNodeValue('laProportionSize') + ":" + sliderNightObjSize.getValue());
			};*/
			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "MotionDetection"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);
					
					tabsCheck(Event.tabs); //调整下tabs高度

					g_iEventTimer = setTimeout("RecordMoveInitDay()", 10);  //解决IE6、7刷新无法绘制画布问题
				}
			});
		}
	});
}

function TamperProof() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(TamperProof);
pr(TamperProof).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/blockalarm.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}
			//遮挡报警灵敏度
			sliderImage1 = new neverModules.modules.slider({targetId:"BlockSensitive",
				sliderCss:"imageslider1",
				barCss:"imageBar2",
				step:1,
				min:1,
				max:3,
				hints:"灵敏度:低"
			});
			sliderImage1.create();
			sliderImage1.wsetValue(0);
			sliderImage1.onchange = function () {
				sliderImage1.setTitle(getNodeValue('laSensitivity') + getNodeValue('BlockSensitiveOpt' + sliderImage1.getValue()));
			};
			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "TamperProof"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
					}, true);
					
					g_transStack.push(function () {
						parent.translator.translatePage(that.getLxd(), document);
					}, true);
					
					tabsCheck(Event.tabs); //调整下tabs高度
					
					g_iEventTimer = setTimeout("RecordKeepInitDay()", 10);  //解决IE6、7刷新无法绘制画布问题
					autoResizeIframe();
				}
			});
		}
	});
}

//区域入侵侦测
function FieldDetecton() {
	SingletonInheritor.implement(this);
	this.m_szAreaInfo = "";
}
SingletonInheritor.declare(FieldDetecton);
pr(FieldDetecton).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;

	$.ajax({
		url:"params/fielddetect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			CreateAlarmOutputList(g_iAlarmOutNum); //列出触发报警输出通道
			$("#spDualVca").hide();
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}

			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "FieldDetect"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);

					tabsCheck(Event.tabs); //调整下tabs高度

					g_iEventTimer = setTimeout("FieldDetectInitDay()", 10);  //解决IE6、7刷新无法绘制画布问题
					autoResizeIframe();
					//重置onclick响应函数
					if (!g_bIsIE) {
						$("#ConfirmTips").attr("onclick", "OKEditScheduleDlg(fieldCompleteCallback)");
						$("#laCancel").attr("onclick", "CancelScheduleDlg(fieldCompleteCallback)");
					}
					if (!g_bFaceDetectAndField && !g_bFaceDetectAndLine && g_bSupportFace) {
						//人脸侦测是否使能
						var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/FaceDetect/1";
						var xmlDoc = $.ajax({
							type:"GET",
							url:szURL,
							beforeSend:function (xhr) {
								xhr.setRequestHeader("If-Modified-Since", "0");
								xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
							},
							async: false
						}).responseXML;
						var _bEnableFace = $(xmlDoc).find("enabled").eq(0).text() == "true";
						if (_bEnableFace) {
							$("#divMsg").modal();
							$("#divMsgContent").html(getNodeValue("FaceLineFieldRelationTips"));
							$("#divEventSubPage").find(":input").prop("disabled", true);
						}
					}
				}
			});
		}
	});

}

//虚焦侦测
function DefocusDetecton() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(DefocusDetecton);
pr(DefocusDetecton).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;

	$.ajax({
		url:"params/defocusdetect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}
			if (!g_bSupportLinkFocus) {
				$("#chFoucs").parent().parent().hide();
			}
			g_transStack.clear();
			g_transStack.push(function () {
				that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "DefocusDetect"])); //这里不需要其他翻译
				parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
				parent.translator.translatePage(that.getLxd(), document);
			}, true);

			tabsCheck(Event.tabs); //调整下tabs高度

			g_iEventTimer = setTimeout("DefocusDetectInit()", 10);  //解决IE6、7刷新无法绘制画布问题
			autoResizeIframe();
		}
	});
}

//越界侦测start
function LineDetecton() {
	SingletonInheritor.implement(this);
	this.m_szAreaInfo = "";
}
SingletonInheritor.declare(LineDetecton);
pr(LineDetecton).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	//HWP.Stop(0);
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/linedetect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			CreateAlarmOutputList(g_iAlarmOutNum);//列出触发报警输出通道
			$("#spDualVca").hide();
			if (!window.parent.g_bIsSupportBeep) {
				$("#MoveSoundAlarm").parent().parent().hide();
			}

			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "LineDetect"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);
					
					tabsCheck(Event.tabs); //调整下tabs高度
					
					g_iEventTimer = setTimeout("LineDetectInitDay()", 10);  //解决IE6、7刷新无法绘制画布问题
					autoResizeIframe();
					if (!g_bIsIE) {
						$("#ConfirmTips").attr("onclick", "OKEditScheduleDlg(lineCompleteCallback)");
						$("#laCancel").attr("onclick", "CancelScheduleDlg(lineCompleteCallback)");
					}
					if (!g_bFaceDetectAndField && !g_bFaceDetectAndLine && g_bSupportFace) {
						//人脸侦测是否使能
						var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/FaceDetect/1";
						var xmlDoc = $.ajax({
							type:"GET",
							url:szURL,
							beforeSend:function (xhr) {
								xhr.setRequestHeader("If-Modified-Since", "0");
								xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
							},
							async: false
						}).responseXML;
						var _bEnableFace = $(xmlDoc).find("enabled").eq(0).text() == "true";
						if (_bEnableFace) {
							$("#divMsg").modal();
							$("#divMsgContent").html(getNodeValue("FaceLineFieldRelationTips"));
							$("#divEventSubPage").find(":input").prop("disabled", true);
						}
					}
				}
			});
		}
	});
}
//越界侦测end

function VideoLoss() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(VideoLoss);
pr(VideoLoss).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/videolost.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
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
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "VideoLoss"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);
					
					tabsCheck(Event.tabs); //调整下tabs高度

					VideoLostInitDay();
					autoResizeIframe();
				}
			});
		}
	});
}

function AlarmInput() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(AlarmInput);
pr(AlarmInput).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/alarmin.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (window.parent.g_szDeviceType != "IPCamera") {
				$("#trLinkagePTZ").show();
			}
			if (!window.parent.g_bIsSupportBeep) {
				$("#InSoundAlarm").parent().parent().hide();
			}
			RecordPTZInitDay();
			CreateAlarmOutputList(g_iAlarmOutNum); //列出触发报警输出通道
			ListCopyChannelAlarm(g_iAlarmInNum);

			$('#AlarmInNo').empty();
			for (var i = 0; i < g_iAlarmInNum; i++) {
				$("<option value='" + i + "'>" + "A<-" + (i + 1) + "</option>").appendTo("#AlarmInNo");
			}
			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "AlarmInput"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);

					tabsCheck(Event.tabs); //调整下tabs高度

					g_iEventTimer = setTimeout("GetAlarmInInfo()", 10);
					autoResizeIframe();
				}
			});
		}
	});
}

function AlarmOutput() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(AlarmOutput);
pr(AlarmOutput).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	var that = this;
	$("#divEventSubPage").empty();
	$.ajax({
		url:"params/alarmout.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					if(g_bSupportStrobeLamp) {
						$("#dvAlarmoutNote").show();
					}
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "AlarmOutput"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);

					tabsCheck(Event.tabs); //调整下tabs高度

					g_iEventTimer = setTimeout("GetAlarmOutNo()", 10);  //加快界面显示
					autoResizeIframe();
				}
			});
		}
	});
}

function Exception() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(Exception);
pr(Exception).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/abnormal.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#ExSoundAlarm").parent().parent().hide();
			}
			g_transStack.clear();
			g_transStack.push(function () {
				that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "Exception"]));
				parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
				parent.translator.translatePage(that.getLxd(), document);
			}, true);
			
			tabsCheck(Event.tabs); //调整下tabs高度

			GetExceptionInfo();
			autoResizeIframe();
		}
	});
}

//其他报警
function OtherAlarm() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(OtherAlarm);
pr(OtherAlarm).initCSS = function () {
	$("#seWLSID").change(function () {
		getWLSInfo($(this).val());
		getAlarmLinkInfo("WLSensor-" + $(this).val());
	});
	//列出报警输出通道
	var szDivInfo = "";
	for (var i = 0; i < g_iAlarmOutNum; i++) {
		szDivInfo = szDivInfo + "<input class='checkbox' name='AlarmOutputCheckbox' id='AlarmOutputCheckboxChanO-" + (i + 1) + "' type='checkbox'>&nbsp;" + "A->" + (i + 1) + "&nbsp;";

		if ((i + 1) % 9 == 0 && i != 0) {
			szDivInfo = szDivInfo + "<br>";
		}
	}
	$("#spWLSDisPlayLinkageList").html(szDivInfo);
	$("#spPIRDisPlayLinkageList").html(szDivInfo);
	$("#spCallHelpDisPlayLinkageList").html(szDivInfo);
	$("#inWLSSelectAllAlarmOutput").prop("checked", false).click(function () {
		if (this.checked) {
			$("#spWLSDisPlayLinkageList").find(":checkbox").prop("checked", true);
		} else {
			$("#spWLSDisPlayLinkageList").find(":checkbox").prop("checked", false);
		}
	});
	$("#inPIRSelectAllAlarmOutput").prop("checked", false).click(function () {
		if (this.checked) {
			$("#spPIRDisPlayLinkageList").find(":checkbox").prop("checked", true);
		} else {
			$("#spPIRDisPlayLinkageList").find(":checkbox").prop("checked", false);
		}
	});
	$("#inCallHelpSelectAllAlarmOutput").prop("checked", false).click(function () {
		if (this.checked) {
			$("#spCallHelpDisPlayLinkageList").find(":checkbox").prop("checked", true);
		} else {
			$("#spCallHelpDisPlayLinkageList").find(":checkbox").prop("checked", false);
		}
	});
	if(!g_bSupportWLS) {
		$("[name='laTriggerWirelessAlarm']").parent().parent().hide();
		$("[name='laLightAudioAlarm']").parent().parent().hide();
	}
}
pr(OtherAlarm).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").hide();
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/OtherAlarm.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			if (!window.parent.g_bIsSupportBeep) {
				$("#divEventSubPage").find(":input[id='InSoundAlarm']").parent().parent().hide();
			}
			that.initCSS();

			$("#dvWLS").find(":radio").prop("checked", true).click();

			if (g_bSupportPIR) {
				$("#dvPIR").show();
				$.ajax({
					url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
					type:"GET",
					dataType:"html",
					success:function (szMsg) {
						$("#TimeScheduleEdit").html(szMsg);
						g_transStack.clear();
						g_transStack.push(function () {
							that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "OtherAlarm"]));
							parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
							parent.translator.translatePage(that.getLxd(), document);
						}, true);
						
						tabsCheck(Event.tabs); //调整下tabs高度
					}
				});

				getPIRInfo();
				getAlarmLinkInfo("PIR");
				getPIRSchedule();
			}

			if (g_bSupportWLS) {
				$("#dvWLS").show();
				getWLSInfo($("#seWLSID").val());
				getAlarmLinkInfo("WLSensor-" + $("#seWLSID").val());
			}

			if (g_bSupportCH) {
				$("#dvCallHelp").show();
				getAlarmLinkInfo("callhelp");
			}

			autoResizeIframe();
		}
	});
}
//人脸侦测
function FaceDetection() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(FaceDetection);
pr(FaceDetection).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
	$.ajax({
		url:"params/facedetect.asp?version=" + window.parent.global_config.web_version,
		type:"GET",
		dataType:"html",
		error:function () {
			//that.update();
		},
		success:function (msg) {
			$("#divEventSubPage").html(msg);
			CreateAlarmOutputList(g_iAlarmOutNum);      //列出触发报警输出通道
			$.ajax({
				url:"params/schedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				success:function (szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function () {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "FaceDetect"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);

					tabsCheck(Event.tabs); //调整下tabs高度

					//帮助说明暂时只针对IPC开放
					if (window.parent.g_szDeviceType == "IPCamera") {
						$("#dvFaceDetect").find(".help").show();
					}

					//获取人脸侦测能力
					var iSenMin = 1;
					var iSenMax = 10;
					$.ajax({
						type:"GET",
						async:false,
						url:m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/FaceDetect/1/capabilities",
						beforeSend:function (xhr) {
							xhr.setRequestHeader("If-Modified-Since", "0");
							xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
						},
						success:function (xmlDoc, textStatus, xhr) {
							iSenMin = parseInt($(xmlDoc).find("sensitivityLevel").eq(0).attr("min"), 10);
							iSenMax = parseInt($(xmlDoc).find("sensitivityLevel").eq(0).attr("max"), 10);
						}
					});
					//初始化灵敏度滑动条
					if ($("#dvFaceDetectSen").html() == "" || g_FaceDetectSenSlider === null) {
						g_FaceDetectSenSlider = new neverModules.modules.slider({targetId:"dvFaceDetectSen",
							sliderCss:"imageslider1",
							barCss:"imageBar2",
							step:1,
							min:iSenMin,
							max:iSenMax,
							boxCss:"boxBar1",
							bBox:true
						});
						g_FaceDetectSenSlider.create();
						g_FaceDetectSenSlider.wsetValue(1);
					}

					getFaceDetectInfo();
					getFaceDetectLinkInfo();
					getFaceDetectSchedule();
					autoResizeIframe();

					if (!g_bFaceDetectAndField && !g_bFaceDetectAndLine && g_bSupportLineDect && g_bSupportFieldDect) {
						//越界侦测是否使能
						var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/LineDetection/1";
						var xmlDoc = $.ajax({
							type:"GET",
							url:szURL,
							beforeSend:function (xhr) {
								xhr.setRequestHeader("If-Modified-Since", "0");
								xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
							},
							async: false
						}).responseXML;
						var _bEnableLine = $(xmlDoc).find("enabled").eq(0).text() == "true";
						//区域入侵是否使能
						szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/FieldDetection/1";
						xmlDoc = $.ajax({
							type:"GET",
							url:szURL,
							beforeSend:function (xhr) {
								xhr.setRequestHeader("If-Modified-Since", "0");
								xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
							},
							async: false
						}).responseXML;
						var _bEnableField = $(xmlDoc).find("enabled").eq(0).text() == "true";
						if (_bEnableLine || _bEnableField) {
							$("#divMsg").modal();
							$("#divMsgContent").html(getNodeValue("FaceLineFieldRelationTips"));
							$("#divEventSubPage").find(":input").prop("disabled", true);
						}
					}
				}
			});

		}
	});
}
//场景变更侦测
function SceneChange() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(SceneChange);
pr(SceneChange).update = function() {
	$('#SetResultTips').html('');
	$("#SaveConfigBtn").show();
	HWP.destory(); //不用此函数，导致divEventSubPage清空时插件不销毁
	$("#divEventSubPage").empty();
	var that = this;
    $.ajax({
		url: "params/scenechange.asp?version=" + window.parent.global_config.web_version,
		type: "GET",
		dataType: "html",
		error: function() {
			//that.update();
		},
		success: function(msg) {
			$("#divEventSubPage").html(msg);
			if(!window.parent.g_bIsSupportBeep) {
				$("#divEventSubPage").find(":input[id='InSoundAlarm']").parent().parent().hide();
			}
			CreateAlarmOutputList(g_iAlarmOutNum);      //列出触发报警输出通道
			
			//计划时刻表
			$.ajax({ 
				url: "params/schedule.asp?version=" + window.parent.global_config.web_version,
				type: "GET",
				dataType:"html",
				success:function(szMsg) {
					$("#TimeScheduleEdit").html(szMsg);
					g_transStack.clear();
					g_transStack.push(function() {
						that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "SceneChange"]));
						parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
						parent.translator.translatePage(that.getLxd(), document);
					}, true);
					
					tabsCheck(Event.tabs); //调整下tabs高度
					
					//获取能力
					var iSenMin = 1;
					var iSenMax = 100;
					//初始化灵敏度滑动条
					if($("#dvSceneChangeSen").html() == "" || g_SceneChangeSenSlider === null) {
						g_SceneChangeSenSlider = new neverModules.modules.slider(
						{targetId: "dvSceneChangeSen",
						sliderCss: "imageslider1",
						barCss: "imageBar2",
						step: 1,
						min: iSenMin,
						max: iSenMax,
						boxCss: "boxBar1",
						bBox:true
						}); 
						g_SceneChangeSenSlider.create();
						g_SceneChangeSenSlider.wsetValue(50);
					}
					getSceneChangeInfo();
					getSceneChangeLinkInfo();
					getSceneChangeSchedule();
					autoResizeIframe();
				}
			});
			
		}
	});
}
/*************************************************
 Function:        RecordMoveInitDay
 Description:    添加通道名称
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function RecordMoveInitDay() {
	var szInfo = getNodeValue('laPlugin');
	if (!checkPlugin('1', szInfo, 1, 'motiondetect', 0)) {
		return;
	}

	if (!CompareFileVersion()) {
		UpdateTips();
	}

	ia(DeviceInfo).queryChannelInfo(); //用于获取视频制式

	g_iEventPreviewTimer = setTimeout(function () {
		if (HWP.Play() !== 0) {
			alert(getNodeValue("previewfailed"));
		}
	}, 10);

	CreateAlarmOutputList(g_iAlarmOutNum); 			//列出触发报警输出通道

	$("#MoveEmail").prop("checked", false);
	$("#MoveSoundAlarm").prop("checked", false);
	$("#MoveMonitorAlarm").prop("checked", false);
	$("#MoveUpload").prop("checked", false);
	//专家、普通模式
	$("#seMoveDetectMode").change(function() {
		HWP.ClearRegion();//清除所画区域
		var szVal = $(this).val();
		if ("expert" == szVal) {
			$("#dvSwitchNormal").hide();
			$("#dvSwitchDayNight").show();
			$("#dvMoveDetectNo").show();
			getMoveDetectInfoExt() //获取专家模式参数
		} else {
			$("#dvSwitchNormal").show();
			$("#dvSwitchDayNight").hide();
			$("#dvMoveDetectNo").hide();
			$("#dvStartAndEndTime").hide();
			$("#dvSwitchDay").hide();
			$("#dvSwitchNight").hide();
			$("#dvSwitchClose").hide();
			GetMoveDetectInfo(); //获取普通模式参数
		}
	});
	//日夜切换模式
	$("#seSwitchDayNight").change(function () {
		var szVal = $(this).val();
		if ("off" == szVal) {
			$("#dvStartAndEndTime").hide();
			$("#dvSwitchDay").hide();
			$("#dvSwitchNight").hide();
			$("#dvSwitchClose").show();
		} else if ("auto" == szVal) {
			$("#dvStartAndEndTime").hide();
			$("#dvSwitchDay").show();
			$("#dvSwitchNight").show();
			$("#dvSwitchClose").hide();
		} else {
			$("#dvStartAndEndTime").show();
			$("#dvSwitchDay").show();
			$("#dvSwitchNight").show();
			$("#dvSwitchClose").hide();
		}
	});
	//移动侦测区域选择
	$("#seMoveDetectNo").change(function () {
		var iSel = parseInt($(this).val(), 10);
		getOneMoveDetectInfo(iSel);
	});
	GetMotionInfo();
}
/*************************************************
 Function:        getActiveMoveDetectMode
 Description:     获取移动侦测生效的模式
 Input:           无
 Output:          无
 return:          无
 *************************************************/
function getActiveMoveDetectMode() {
	//生效的移动侦测模式，0-普通模式  1-专家模式
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetectionExt";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#seMoveDetectMode").val($(xmlDoc).find("activeMode").eq(0).text()).change();
			$("#dvAreaSettings").hide();
			$("#dvAdvancedvSettings").show();
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#dvAreaSettings").show();
			$("#dvAdvancedvSettings").hide();
			GetMoveDetectInfo();
		}
	});
}
/*************************************************
 Function:        GetMoveDetectInfo
 Description:    获取移动侦测信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetMoveDetectInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetection";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			m_szMoveDetectXmlStr = xhr.responseText;
			var szMoveDetectXmlStr = m_szMoveDetectXmlStr;

			$("#IsUseMotion").prop("checked", "true" == $(xmlDoc).find('enabled').eq(0).text());
			EnableMoveDetect();

			sliderImage1.wsetValue(0);
//			sliderImage1.setTitle(getNodeValue('laSensitivity') + sliderImage1.getValue());
			if ($(xmlDoc).find('MotionDetectionLayout').length > 0) {
				var MoveSensitive = $(xmlDoc).find('sensitivityLevel').eq(0).text();
				MoveSensitive = Number(MoveSensitive);
				sliderImage1.wsetValue(MoveSensitive);
//				sliderImage1.setTitle(getNodeValue('laSensitivity') + MoveSensitive);
			}
			
			var szXml = "<?xml version='1.0'?><MoveDetection><videoFormat>PAL</videoFormat>";
			szXml += "<RegionType>grid</RegionType><Grid><rowGranularity>"+ $(xmlDoc).find("rowGranularity").eq(0).text() +"</rowGranularity>";
			szXml += "<columnGranularity>"+ $(xmlDoc).find("columnGranularity").eq(0).text() +"</columnGranularity></Grid>";
			szXml += "<DisplayMode>transparent</DisplayMode><gridMap>" + $(xmlDoc).find("gridMap").eq(0).text() + "</gridMap></MoveDetection>";
			HWP.SetRegionInfo(szXml);//设置移动侦测区域

			if ($(xmlDoc).find("enableHighlight").length > 0) {
				$("#divHighLight").show();
				$("#chEnableHighLight").prop("checked", $(xmlDoc).find("enableHighlight").eq(0).text() == "true");
			} else {
				$("#divHighLight").hide();
			}
			autoResizeIframe();
		},
		error:function (xhr, textStatus, errorThrown) {
			if (xhr.status == 403) {
				HWP.ClearRegion();//清除所画区域
				$("input", document).each(function (i) {
					$(this).prop("disabled", true);
				});
				$("#SaveConfigBtn").prop('disabled', true); //保存按钮为不可用状态
			}
		}
	});
}
/*************************************************
 Function:        getMoveDetectInfoExt
 Description:    获取高级移动侦测信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getMoveDetectInfoExt() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetectionExt";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			g_szMoveDetectInfo = xhr.responseText;
			
			$("#IsUseMotion").prop("checked", "true" == $(xmlDoc).find('enabled').eq(0).text());
			EnableMoveDetect();

			if ($(xmlDoc).find("enableHighlight").length > 0) {
				$("#divHighLight").show();
				$("#chEnableHighLight").prop("checked", $(xmlDoc).find("enableHighlight").eq(0).text() == "true");
			} else {
				$("#divHighLight").hide();
			}
			
			var _oMotionSwitch = $(xmlDoc).find("MotionDetectionSwitch").eq(0);
			$("#seSwitchDayNight").val(_oMotionSwitch.find("type").eq(0).text());
			$("#inStartTime").val(_oMotionSwitch.find("beginTime").eq(0).text());
			$("#inEndTime").val(_oMotionSwitch.find("endTime").eq(0).text());

			var iSelMoveDetect = parseInt($("#seMoveDetectNo").val(), 10);
			getOneMoveDetectInfo(iSelMoveDetect);
		},
		error:function (xhr, textStatus, errorThrown) {
			if (xhr.status == 403) {
				HWP.ClearRegion();//清除所画区域
				$("input", document).each(function (i) {
					$(this).prop("disabled", true);
				});
				$("#SaveConfigBtn").prop('disabled', true); //保存按钮为不可用状态
			}
		}
	});
}
/*************************************************
 Function:       getOneMoveDetectInfo
 Description:    获取一个移动侦测信息
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function getOneMoveDetectInfo(iNo) {
	var xmlDoc = parseXmlFromStr(g_szMoveDetectInfo);
	var _oMoveDetectList = $(xmlDoc).find("MotionDetectionRegion");
	if (_oMoveDetectList.length < iNo) {
		//return;
	}
	//先显示出来，否则滑动条无法设置
	$("#dvSwitchDay").show();
	$("#dvSwitchNight").show();
	$("#dvSwitchClose").show();
	var _oSelMoveDetect = null;
	_oMoveDetectList.each(function () {
		if (iNo == parseInt($(this).find("id").eq(0).text(), 10)) {
			_oSelMoveDetect = $(this);
			return false;
		}
	});
	if (null !== _oSelMoveDetect) {
		sliderCloseSens.wsetValue(parseInt(_oSelMoveDetect.find("sensitivityLevel").eq(0).text(), 10));
		sliderCloseObjSize.wsetValue(parseInt(_oSelMoveDetect.find("objectSize").eq(0).text(), 10));
		sliderDaySens.wsetValue(parseInt(_oSelMoveDetect.find("daySensitivityLevel").eq(0).text(), 10));
		sliderDayObjSize.wsetValue(parseInt(_oSelMoveDetect.find("dayObjectSize").eq(0).text(), 10));
		sliderNightSens.wsetValue(parseInt(_oSelMoveDetect.find("nightSensitivityLevel").eq(0).text(), 10));
		sliderNightObjSize.wsetValue(parseInt(_oSelMoveDetect.find("nightObjectSize").eq(0).text(), 10));
	} else {
		sliderCloseSens.wsetValue(0);
		sliderCloseObjSize.wsetValue(0);
		sliderDaySens.wsetValue(0);
		sliderDayObjSize.wsetValue(0);
		sliderNightSens.wsetValue(0);
		sliderNightObjSize.wsetValue(0);
	}
	autoResizeIframe();
	$("#seSwitchDayNight").change();
	
	var szXml = "<?xml version='1.0' encoding='utf-8' ?><DetectionRegionInfo><videoFormat>PAL</videoFormat><RegionType>roi</RegionType><ROI><HorizontalResolution>1000</HorizontalResolution><VerticalResolution>1000</VerticalResolution></ROI><DisplayMode>transparent</DisplayMode><MaxRegionNum>1</MaxRegionNum><DetectionRegionList>";
	
	
	if (null !== _oSelMoveDetect) {
		var _oRegionCoordinatesList = _oSelMoveDetect.find("RegionCoordinates");
		if (_oRegionCoordinatesList.length > 0) {
			szXml += "<DetectionRegion><RegionCoordinatesList>";
			for (var i = 0; i < _oRegionCoordinatesList.length; i++) {
				szXml += "<RegionCoordinates><positionX>" + _oRegionCoordinatesList.eq(i).find("positionX").eq(0).text() + "</positionX><positionY>" + (_oRegionCoordinatesList.eq(i).find("positionY").eq(0).text()) + "</positionY></RegionCoordinates>";
			}
			szXml += "</RegionCoordinatesList></DetectionRegion>";
		}
	}
	szXml += "</DetectionRegionList></DetectionRegionInfo>";
	HWP.SetRegionInfo(szXml);//设置移动侦测区域
}
/*************************************************
 Function:       setMoveDetectInfoExt
 Description:    设置高级移动侦测信息
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function setMoveDetectInfoExt() {
	if ($("#CoverStartMapbutton").html() == getNodeValue('CoverStopMapbuttonTips')) {
		HWP.SetDrawStatus(false);
		$("#CoverStartMapbutton").html(getNodeValue('CoverStartMapbutton'));
	}
	var xmlDoc = parseXmlFromStr(g_szMoveDetectInfo);
	//设置移动侦测区域
	$(xmlDoc).find('enabled').eq(0).text($("#IsUseMotion").prop("checked").toString());
	if ($("#divHighLight").css("display") != "none") {
		$(xmlDoc).find("enableHighlight").eq(0).text($("#chEnableHighLight").prop("checked").toString());
	}
	
	var _oSelMoveDetect = $(xmlDoc).find("MotionDetectionRegion");
	if (_oSelMoveDetect.length == 0) {
		var szXml = "<?xml version='1.0' encoding='utf-8' ?><MotionDetectionRegion><id>"+parseInt($("#seMoveDetectNo").val(), 10)+"</id><enabled>true</enabled><sensitivityLevel>0</sensitivityLevel><daySensitivityLevel>0</daySensitivityLevel><nightSensitivityLevel>0</nightSensitivityLevel><objectSize>0</objectSize><dayObjectSize>0</dayObjectSize><nightObjectSize>0</nightObjectSize><RegionCoordinatesList><RegionCoordinates><positionX>0</positionX><positionY>0</positionY></RegionCoordinates><RegionCoordinates><positionX>0</positionX><positionY>0</positionY></RegionCoordinates><RegionCoordinates><positionX>0</positionX><positionY>0</positionY></RegionCoordinates><RegionCoordinates><positionX>0</positionX><positionY>0</positionY></RegionCoordinates></RegionCoordinatesList></MotionDetectionRegion>";
		_oSelMoveDetect = parseXmlFromStr(szXml);
		$(xmlDoc).find("MotionDetectionRegionList").eq(0).append($(_oSelMoveDetect.cloneNode(true)).children());
	} else {
		_oSelMoveDetect.each(function (i) {
			if(i > 0) {
				$(this).remove();
			} else {
				$(this).find("id").eq(0).text($("#seMoveDetectNo").val());
			}
		})
	}
	_oSelMoveDetect = $(xmlDoc).find("MotionDetectionRegion").eq(0);
	var _oMotionSwitch = $(xmlDoc).find("MotionDetectionSwitch").eq(0);
	
	var _szSwitchDayNight = $("#seSwitchDayNight").val();
	_oMotionSwitch.find("type").text(_szSwitchDayNight);
	if ("auto" == _szSwitchDayNight || "schedule" == _szSwitchDayNight) {
		if ("schedule" == _szSwitchDayNight) {
			_oMotionSwitch.find("beginTime").text($("#inStartTime").val());
			_oMotionSwitch.find("endTime").text($("#inEndTime").val());
		}
		_oSelMoveDetect.find("daySensitivityLevel").text(sliderDaySens.getValue());
		_oSelMoveDetect.find("dayObjectSize").text(sliderDayObjSize.getValue());
		_oSelMoveDetect.find("nightSensitivityLevel").text(sliderNightSens.getValue());
		_oSelMoveDetect.find("nightObjectSize").text(sliderNightObjSize.getValue());
	} else {
		_oSelMoveDetect.find("sensitivityLevel").text(sliderCloseSens.getValue());
		_oSelMoveDetect.find("objectSize").text(sliderCloseObjSize.getValue());
	}
	
	
	var szAreaXmlInfo = HWP.GetRegionInfo();
	var _oAremXmlDoc = parseXmlFromStr(szAreaXmlInfo)
	
	var _oRegionCoordinatesList = _oSelMoveDetect.find("RegionCoordinates");
	if ($(_oAremXmlDoc).find("RegionCoordinates").length > 0) {
		for (var i = 0; i < _oRegionCoordinatesList.length; i++) {
			_oRegionCoordinatesList.eq(i).find("positionX").eq(0).text($(_oAremXmlDoc).find("positionX").eq((4-i)%4).text());
			_oRegionCoordinatesList.eq(i).find("positionY").eq(0).text($(_oAremXmlDoc).find("positionY").eq((4-i)%4).text());
		}
	} else {
		for (var i = 0; i < _oRegionCoordinatesList.length; i++) {
			_oRegionCoordinatesList.eq(i).find("positionX").eq(0).text(0);
			_oRegionCoordinatesList.eq(i).find("positionY").eq(0).text(0);
		}
	}
	
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetectionExt";
	$.ajax({
		type:"PUT",
		url:szURL,
		data:xmlDoc,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			SetMotionLink();
			getMoveDetectInfoExt();
		},
		error:function (xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        GetMoveDetectLink
 Description:    获取移动侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetMoveDetectLink() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/VMD-1";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			var iMethodNum = $(xmlDoc).find('notificationMethod').length;
			//报警输入联动信息
			for (i = 0; i < iMethodNum; i++) {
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
				if ("FTP" == $(xmlDoc).find('notificationMethod').eq(i).text()) {
					$("#MoveFTP").prop("checked", true);
				}
			}

			var iAnalogOutPut = $(xmlDoc).find('outputIOPortID').length;
			for (j = 0; j < iAnalogOutPut; j++) {
				var iNo = $(xmlDoc).find('outputIOPortID').eq(j).text();
				for (var i = 0; i < g_iAlarmOutNum; i++) {
					if ((i+1) == iNo) {
						iNo = i;
						break;
					}
				}
				$("#AlarmOutputCheckboxChanO-" + (iNo + 1)).prop("checked", true);
			}

			//触发通道录像
			var iAnalogRecord = $(xmlDoc).find('videoInputID').length;
			for (j = 0; j < iAnalogRecord; j++) {
				var iNo = $(xmlDoc).find('videoInputID').eq(j).text();
				if (iNo <= m_iAChannelNum) {
					$("#TriggerRecordCheckboxChan" + iNo).prop("checked", true);
				}
			}
			CheackAlarmOutputAllSel();
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:        GetMoveDetectSchedule
 Description:    获取移动侦测布防时间
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetMoveDetectSchedule() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/motionDetections";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//清空计划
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

				for (var i = 0; i < xmlScheduleDoc.find('dayOfWeek').length; i++) {
					dayofWeek = xmlScheduleDoc.find('dayOfWeek').eq(i).text();
					for (var j = 0; j < 8; j++) {
						if (m_szWeek[dayofWeek - 1][j][0] == '00:00:00' && m_szWeek[dayofWeek - 1][j][1] == '00:00:00') {
							m_szWeek[dayofWeek - 1][j][0] = xmlScheduleDoc.find('TimeRange').eq(i).children('beginTime').eq(0).text();
							m_szWeek[dayofWeek - 1][j][1] = xmlScheduleDoc.find('TimeRange').eq(i).children('endTime').eq(0).text();
							break;
						}
					}
				}
				if (m_bHolidayEnable) {
					for (var i = 0; i < xmlScheduleDoc.find('HolidayBlockList').eq(0).children('TimeBlock').length; i++) {
						for (var j = 0; j < 8; j++) {
							if ((m_szWeek[7][j][0] == '00:00:00' && m_szWeek[7][j][1] == '00:00:00') || (m_szWeek[7][j][0] != '00:00:00' && m_szWeek[7][j][1] == '00:00:00')) {
								m_szWeek[7][j][0] = xmlScheduleDoc.find('HolidayBlockList').eq(0).find('beginTime').eq(i).text();
								m_szWeek[7][j][1] = xmlScheduleDoc.find('HolidayBlockList').eq(0).find('endTime').eq(i).text();
								break;
							}
						}
					}
				}
			}
			InitDrawSchedule();
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:        GetMotionInfo
 Description:    获取硬盘录像机的通道移动侦测参数信息
 Input:            lChannelNum    对应通道号
 Output:            无
 Return:            以XML形式记录硬盘录像机通道移动侦测参数信息的一个字符串。
 *************************************************/
function GetMotionInfo() {
	getActiveMoveDetectMode();
	GetMoveDetectLink();
	GetMoveDetectSchedule();
}
/*************************************************
 Function:        StartHuaCover
 Description:    开始画图
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function StartHuaCover() {
	//这里采用name,防止多页面ID相同导致无法切换绘制与停止绘制提示
	if ($("[name='CoverStartMapbutton']").val() == getNodeValue('CoverStartMapbutton')) {
		HWP.SetDrawStatus(true);
		$("[name='CoverStartMapbutton']").val(getNodeValue("CoverStopMapbuttonTips"));
	} else {
		HWP.SetDrawStatus(false);
		$("[name='CoverStartMapbutton']").val(getNodeValue("CoverStartMapbutton"));
	}
}
/*************************************************
 Function:        ClearMapCover
 Description:    清除画图
 Input:            iType: 清除区域类型
 Output:            无
 return:            无
 *************************************************/
function ClearMapCover(iType) {
	Warning = confirm(getNodeValue('ClearRegionTips'));
	if (Warning) {
		HWP.ClearRegion();//清除所画区域
	}
}
/*************************************************
 Function:        SetMoveDetectInfo
 Description:    设置移动侦测
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetMoveDetectInfo() {
	if ($("#CoverStartMapbutton").html() == getNodeValue('CoverStopMapbuttonTips')) {
		HWP.SetDrawStatus(false);
		$("#CoverStartMapbutton").html(getNodeValue('CoverStartMapbutton'));
	}
	if ($("#dvAdvancedvSettings").css("display") != "none") {
		if ("expert" == $("#seMoveDetectMode").val()) {
			return setMoveDetectInfoExt();
		}
	}
	
	var szAreaXmlInfo = HWP.GetRegionInfo();

	DeleteMoveDetectInfo();

	//获取移动侦测区域
	var xmlDocTemp = parseXmlFromStr(szAreaXmlInfo);
	var xmlDoc = parseXmlFromStr(m_szMoveDetectXmlStr);
	$(xmlDoc).find("gridMap").eq(0).text($(xmlDocTemp).find("gridMap").eq(0).text());
	$(xmlDoc).find('enabled').eq(0).text($("#IsUseMotion").prop("checked").toString());

	$(xmlDoc).find('sensitivityLevel').eq(0).text(sliderImage1.getValue());
	
	if ($("#divHighLight").css("display") != "none") {
		$(xmlDoc).find("enableHighlight").eq(0).text($("#chEnableHighLight").prop("checked").toString());
	}
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetection";
	$.ajax({
		type:"PUT",
		url:szURL,
		data:xmlDoc,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			SetMotionLink();
		},
		error:function (xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        DeleteMoveDetectInfo
 Description:    删除移动侦测区域
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function DeleteMoveDetectInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/motionDetection/regions";
	$.ajax({
		type:"DELETE",
		url:szURL,
		async:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		}
	});
}
/*************************************************
 Function:        SetMotionSchedule
 Description:    设置移动侦测布防时间
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetMotionSchedule() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/motionDetections";
	var xmlDoc = CreateScheduleDoc("VMD", "", "");//修改创建布防时间xml方式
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
		complete:function (xhr, textStatus) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        SetMotionLink
 Description:    设置移动侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetMotionLink() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/VMD-1";
	var xmlDoc = CreateLinkDoc("VMD");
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
			SetMotionSchedule();
		},
		error:function (xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        TransDevToOcxRegion
 Description:    将设备传过来的xml转换成插件需要的xml格式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function TransDevToOcxRegion(strInfo, strType) {
	var xmlTempDoc = parseXmlFromStr(strInfo);
	var xmlDoc = new createxmlDoc();
	var Instruction = xmlDoc.createProcessingInstruction("xml", "version='1.0' encoding='utf-8'");
	xmlDoc.appendChild(Instruction);

	Root = xmlDoc.createElement("DetectionRegionInfo");

	Element = xmlDoc.createElement("videoFormat");
	text = xmlDoc.createTextNode(m_iVideoOutNP);
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("RegionType");
	var RegionType = "roi";
	if (strType == "movedetect") {
		RegionType = $(xmlTempDoc).find('regionType').eq(0).text();
	}
	text = xmlDoc.createTextNode(RegionType);
	Element.appendChild(text);
	Root.appendChild(Element);

	if (RegionType == "grid") {
		Grid = xmlDoc.createElement("Grid");

		Element = xmlDoc.createElement("rowGranularity");
		text = xmlDoc.createTextNode($(xmlTempDoc).find('rowGranularity').eq(0).text());
		Element.appendChild(text);
		Grid.appendChild(Element);

		Element = xmlDoc.createElement("columnGranularity");
		text = xmlDoc.createTextNode($(xmlTempDoc).find('columnGranularity').eq(0).text());
		Element.appendChild(text);
		Grid.appendChild(Element);

		Root.appendChild(Grid);
	} else {
		ROI = xmlDoc.createElement("ROI");

		Element = xmlDoc.createElement("HorizontalResolution");
		text = xmlDoc.createTextNode("704");//暂时写成固定的，需从设备获取
		Element.appendChild(text);
		ROI.appendChild(Element);

		Element = xmlDoc.createElement("VerticalResolution");
		if (m_iVideoOutNP == 'PAL') {
			text = xmlDoc.createTextNode("576");//暂时写成固定的，需从设备获取
		} else {
			text = xmlDoc.createTextNode("480");//暂时写成固定的，需从设备获取
		}
		Element.appendChild(text);
		ROI.appendChild(Element);

		Root.appendChild(ROI);
	}

	Element = xmlDoc.createElement("DisplayMode");
	if (strType == "movedetect") {
		text = xmlDoc.createTextNode("transparent");
	} else {
		text = xmlDoc.createTextNode("shelter");
	}
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("MaxRegionNum");
	if (strType == "movedetect") {
		text = xmlDoc.createTextNode("8");//暂时写成固定的，需从设备获取
	} else if (strType == "tamperdetection") {
		text = xmlDoc.createTextNode("1");
	} else {
		text = xmlDoc.createTextNode("4");
	}
	Element.appendChild(text);
	Root.appendChild(Element);

	DetectionRegionList = xmlDoc.createElement("DetectionRegionList");
	for (var i = 0; i < $(xmlTempDoc).find('RegionCoordinatesList').length; i++) //几个区域
	{
		DetectionRegion = xmlDoc.createElement("DetectionRegion");
		RegionCoordinatesList = xmlDoc.createElement("RegionCoordinatesList");
		for (var j = 0; j < $(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionX').length; j++)//几个坐标
		{
			RegionCoordinates = xmlDoc.createElement("RegionCoordinates");

			Element = xmlDoc.createElement("positionX");
			text = xmlDoc.createTextNode($(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionX').eq(j).text());
			Element.appendChild(text);
			RegionCoordinates.appendChild(Element);

			Element = xmlDoc.createElement("positionY");
			text = xmlDoc.createTextNode($(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionY').eq(j).text());
			Element.appendChild(text);
			RegionCoordinates.appendChild(Element);

			RegionCoordinatesList.appendChild(RegionCoordinates);
		}
		DetectionRegion.appendChild(RegionCoordinatesList);
		DetectionRegionList.appendChild(DetectionRegion);
	}
	Root.appendChild(DetectionRegionList);
	xmlDoc.appendChild(Root);

	return xmlToStr(xmlDoc);
}
/*************************************************
 Function:        TransOcxToDevRegion
 Description:    将插件传过来的xml转换成设备需要的xml格式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function TransOcxToDevRegion(strDeviceInfo, strOcxInfo, strType) {
	var xmlDoc = parseXmlFromStr(strDeviceInfo);
	var xmlTempDoc = parseXmlFromStr(strOcxInfo);

	if (strType == "movedetect") {
		var DetectionRegionList = $(xmlDoc).find('MotionDetectionRegionList').eq(0);
		DetectionRegionList.children().remove();
		var strTemp = "MotionDetectionRegion";
	} else if (strType == "tamperdetection") {
		var DetectionRegionList = $(xmlDoc).find('TamperDetectionRegionList').eq(0);
		DetectionRegionList.children().remove();
		var strTemp = "TamperDetectionRegion";
	} else {
		var DetectionRegionList = $(xmlDoc).find('PrivacyMaskRegionList').eq(0);
		DetectionRegionList.children().remove();
		var strTemp = "PrivacyMaskRegion";
	}
	for (var i = 0; i < $(xmlTempDoc).find('DetectionRegion').length; i++) {
		var DetectionRegion = xmlDoc.createElement(strTemp);

		var Element = xmlDoc.createElement("id");
		var text = xmlDoc.createTextNode(i + 1);
		Element.appendChild(text);
		DetectionRegion.appendChild(Element);

		Element = xmlDoc.createElement("enabled");
		text = xmlDoc.createTextNode("true");
		Element.appendChild(text);
		DetectionRegion.appendChild(Element);

		if (strType != "videoshelter") {
			Element = xmlDoc.createElement("sensitivityLevel");
			text = xmlDoc.createTextNode("0");
			Element.appendChild(text);
			DetectionRegion.appendChild(Element);
		}
		if (strType == "movedetect") {
			Element = xmlDoc.createElement("detectionThreshold");
			text = xmlDoc.createTextNode("50");
			Element.appendChild(text);
			DetectionRegion.appendChild(Element);
		}

		var RegionCoordinatesList = xmlDoc.createElement("RegionCoordinatesList");
		//几个坐标
		for (var j = 0; j < $(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionX').length; j++) {
			var RegionCoordinates = xmlDoc.createElement("RegionCoordinates");

			Element = xmlDoc.createElement("positionX");
			text = xmlDoc.createTextNode($(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionX').eq(j).text());
			Element.appendChild(text);
			RegionCoordinates.appendChild(Element);

			Element = xmlDoc.createElement("positionY");
			text = xmlDoc.createTextNode($(xmlTempDoc).find('RegionCoordinatesList').eq(i).find('positionY').eq(j).text());
			Element.appendChild(text);
			RegionCoordinates.appendChild(Element);

			RegionCoordinatesList.appendChild(RegionCoordinates);
		}
		DetectionRegion.appendChild(RegionCoordinatesList);
		DetectionRegionList.append(DetectionRegion);
	}

	return xmlDoc;
}
/*************************************************
 Function:        EnableMoveDetect
 Description:    移动侦测使能
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function EnableMoveDetect() {
	if ($("#IsUseMotion").prop("checked")) {
		$("#ScheduleEditBtn").prop("disabled", false);
		/*$(".videocontrols").prop("disabled",false);
		 $("#chEnableHighLight").prop("disabled",false);
		 $("#tableEventLinkage").find(":checkbox").prop("disabled",false);*/
	} else {
		$("#ScheduleEditBtn").prop("disabled", true);
		/*$(".videocontrols").prop("disabled",true);
		 $("#chEnableHighLight").prop("disabled",true);
		 $("#tableEventLinkage").find(":checkbox").prop("disabled",true);*/
	}
}
/*************************************************
 Function:        getPIRInfo
 Description:    获取PIR报警信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getPIRInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/WLAlarm/PIR";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#inEnablePIRAlarm").prop("checked", $(xmlDoc).find("enabled").eq(0).text() == "true" ? true : false);
			$("#inPIRName").val($(xmlDoc).find("name").eq(0).text());
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#inEnablePIRAlarm").prop("checked", false);
			$("#inPIRName").val("");
		}
	});
}
/*************************************************
 Function:        getWLSInfo
 Description:    获取单个无线报警信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getWLSInfo(iID) {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/WLAlarm/WLSensors/" + iID;
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#inEnableWLSAlarm").prop("checked", $(xmlDoc).find("enabled").eq(0).text() == "true" ? true : false);
			$("#inWLSName").val($(xmlDoc).find("name").eq(0).text());
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#inEnableWLSAlarm").prop("checked", false);
			$("#inWLSName").val("");
		}
	});
}
/*************************************************
 Function:        getAlarmLinkInfo
 Description:    获取报警联动信息信息
 Input:            szType  类型
 Output:            无
 return:            无
 *************************************************/
function getAlarmLinkInfo(szType) {
	if (szType == "PIR") {
		var szParent = "dvPIR";
	} else if (szType == "callhelp") {
		var szParent = "dvCallHelp";
	} else {
		var szParent = "dvWLS";
	}
	$("#" + szParent).find("#dvEventLinkage").find(":checkbox").prop("checked", false);
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/" + szType;
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			var oNotificationMethod = $(xmlDoc).find("notificationMethod");
			var iMethodNum = oNotificationMethod.length;
			for (var i = 0; i < iMethodNum; i++)//报警输入联动信息
			{
				var szMethod = oNotificationMethod.eq(i).text();
				if ("email" == szMethod) {
					$("#" + szParent).find("#InEmail").prop("checked", true);
				}

				if ("beep" == szMethod) {
					$("#" + szParent).find("#InSoundAlarm").prop("checked", true);
				}
				if ("center" == szMethod) {
					$("#" + szParent).find("#InUpload").prop("checked", true);
				}
				if ("FTP" == szMethod) {
					$("#" + szParent).find("#InFTP").prop("checked", true);
				}
				if ("monitorAlarm" == szMethod) {
					$("#" + szParent).find("#InMonitorAlarm").prop("checked", true);
				}
				if ("LightAudioAlarm" == szMethod) {
					$("#" + szParent).find("#inLightAudioAlarm").prop("checked", true);
				}
			}

			var iAnalogOutPut = $(xmlDoc).find("outputIOPortID").length;
			for (j = 0; j < iAnalogOutPut; j++) {
				var iNo = $(xmlDoc).find("outputIOPortID").eq(j).text();
				for (var i = 0; i < g_iAlarmOutNum; i++) {
					if ((i+1) == iNo) {
						iNo = i;
						break;
					}
				}
				$("#" + szParent).find("#AlarmOutputCheckboxChanO-" + (iNo + 1)).prop("checked", true);
			}
			//是否全选
			if (szType == "PIR") {
				var oCheckbox = $("#spPIRDisPlayLinkageList").find(":checkbox")
				oCheckbox.each(function (i) {
					if (this.checked) {
						if ((i + 1) >= oCheckbox.length) {
							$("#inPIRSelectAllAlarmOutput").prop("checked", true);
						}
					} else {
						$("#inPIRSelectAllAlarmOutput").prop("checked", false);
						return false;
					}
				});
			} else if (szType == "callhelp") {
				var oCheckbox = $("#spCallHelpDisPlayLinkageList").find(":checkbox")
				oCheckbox.each(function (i) {
					if (this.checked) {
						if ((i + 1) >= oCheckbox.length) {
							$("#inCallHelpSelectAllAlarmOutput").prop("checked", true);
						}
					} else {
						$("#inCallHelpSelectAllAlarmOutput").prop("checked", false);
						return false;
					}
				});
			} else {
				var oCheckbox = $("#spWLSDisPlayLinkageList").find(":checkbox")
				oCheckbox.each(function (i) {
					if (this.checked) {
						if ((i + 1) >= oCheckbox.length) {
							$("#inWLSSelectAllAlarmOutput").prop("checked", true);
						}
					} else {
						$("#inWLSSelectAllAlarmOutput").prop("checked", false);
						return false;
					}
				});
			}
			//触发录像通道
			if ($(xmlDoc).find("videoInputID").length > 0) {
				$("#" + szParent).find("#inRecord").prop("checked", true);
			}
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:        getPIRSchedule
 Description:    获取PIR计划信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getPIRSchedule() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/PIR";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#dvPIRSchedule").show();
			autoResizeIframe();
			//清空时间
			for (var i = 0; i < 8; i++) {
				for (var j = 0; j < 8; j++) {
					m_szWeek[i][j][0] = "00:00:00";
					m_szWeek[i][j][1] = "00:00:00";
				}
			}
			var xmlScheduleDoc = $(xmlDoc).find("Schedule").eq(0);
			if (xmlScheduleDoc != null) {
				//按能力数量隐藏和显示
				var iMaxSize = $(xmlDoc).find("TimeBlockList").eq(0).attr("size");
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

				for (var i = 0; i < xmlScheduleDoc.find('dayOfWeek').length; i++) {
					dayofWeek = xmlScheduleDoc.find('dayOfWeek').eq(i).text();
					for (var j = 0; j < 8; j++) {
						if (m_szWeek[dayofWeek - 1][j][0] == '00:00:00' && m_szWeek[dayofWeek - 1][j][1] == '00:00:00') {
							m_szWeek[dayofWeek - 1][j][0] = xmlScheduleDoc.find('TimeRange').eq(i).children('beginTime').eq(0).text();
							m_szWeek[dayofWeek - 1][j][1] = xmlScheduleDoc.find('TimeRange').eq(i).children('endTime').eq(0).text();
							break;
						}
					}
				}
				if (m_bHolidayEnable) {
					for (var i = 0; i < xmlScheduleDoc.find('HolidayBlockList').eq(0).children('TimeBlock').length; i++) {
						for (var j = 0; j < 8; j++) {
							if ((m_szWeek[7][j][0] == '00:00:00' && m_szWeek[7][j][1] == '00:00:00') || (m_szWeek[7][j][0] != '00:00:00' && m_szWeek[7][j][1] == '00:00:00')) {
								m_szWeek[7][j][0] = xmlScheduleDoc.find('HolidayBlockList').eq(0).find('beginTime').eq(i).text();
								m_szWeek[7][j][1] = xmlScheduleDoc.find('HolidayBlockList').eq(0).find('endTime').eq(i).text();
								break;
							}
						}
					}
				}
			}
			g_transStack.push(InitDrawSchedule, true);
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#dvPIRSchedule").hide();
		}
	});
}
/*************************************************
 Function:        setPIRSchedule
 Description:    获取PIR计划信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function setPIRSchedule() {
	var xmlDoc = CreateScheduleDoc("PIR", "", "");
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/PIR";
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
		complete:function (xhr, textStatus) {
			SaveState(xhr, "spSavePIRTips");
		}
	});
}
/*************************************************
 Function:        setOtherAlarmInfo
 Description:    设置其他报警信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function setOtherAlarmInfo(szType) {
	if (szType == "PIR") {
		if (!CheckDeviceName($("#inPIRName").val(), 'inPIRNameTips', 1)) {
			return;
		}
		var szXml = "<?xml version='1.0' encoding='UTF-8'?><PIRAlarm><enabled>" + $("#inEnablePIRAlarm").prop("checked").toString() + "</enabled><name>" + $("#inPIRName").val() + "</name></PIRAlarm>";
		var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/WLAlarm/PIR";
	} else if (szType == "callhelp") {
		return;
	} else {

		if (!CheckDeviceName($("#inWLSName").val(), 'inWLSNameTips', 1)) {
			return;
		}
		var szXml = "<?xml version='1.0' encoding='UTF-8'?><WirelessSensor><id>" + $("#seWLSID").val() + "</id><enabled>" + $("#inEnableWLSAlarm").prop("checked").toString() + "</enabled><name>" + $("#inWLSName").val() + "</name></WirelessSensor>";
		var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/WLAlarm/WLSensors/" + $("#seWLSID").val();
	}
	var xmlDoc = parseXmlFromStr(szXml);
	$.ajax({
		type:"PUT",
		url:szURL,
		data:xmlDoc,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		complete:function (xhr, textStatus) {
			if (szType == "PIR") {
				if ($("#dvPIRSchedule").css("display") != "none") {
					setPIRSchedule();
				} else {
					SaveState(xhr, "spSavePIRTips");
				}
			} else {
				SaveState(xhr, "spSaveWLSTips");
			}
		}
	});
}

/*************************************************
 Function:        setOtherAlarmLinkDoc
 Description:    设置其他报警联动信息
 Input:            szType  类型
 Output:            无
 return:            无
 *************************************************/
function setOtherAlarmLinkDoc(szType) {
	if (szType == "PIR") {
		var szParent = "dvPIR";
	} else if (szType == "callhelp") {
		var szParent = "dvCallHelp";
	} else {
		var szParent = "dvWLS";
	}

	var szXml = "<?xml version='1.0' encoding='UTF-8'?><EventTrigger>";

	if (szType == "PIR") {
		szXml += "<id>PIR</id><eventType>PIR</eventType><eventDescription>PIR Event trigger Information</eventDescription><videoInputChannelID>1</videoInputChannelID><dynVideoInputChannelID>1</dynVideoInputChannelID><EventTriggerNotificationList>";
	} else if (szType == "callhelp") {
		szXml += "<id>callhelp</id><eventType>callhelp</eventType><eventDescription>PIR Event trigger Information</eventDescription><videoInputChannelID>1</videoInputChannelID><dynVideoInputChannelID>1</dynVideoInputChannelID><EventTriggerNotificationList>";
	} else {
		szXml += "<id>WLSensor-" + $("#seWLSID").val() + "</id>";
		szXml += "<eventType>WLSensor</eventType><eventDescription>WLSensor Event trigger Information</eventDescription><WLSensorID>" + $("#seWLSID").val() + "</WLSensorID><videoInputChannelID>1</videoInputChannelID><dynVideoInputChannelID>1</dynVideoInputChannelID><EventTriggerNotificationList>";
	}
	if ($("#" + szParent).find("#InEmail").prop("checked"))                //邮件联动
	{
		szXml += "<EventTriggerNotification><id>email</id><notificationMethod>email</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}

	if ($("#" + szParent).find("#InSoundAlarm").prop("checked"))            //声音报警
	{
		szXml += "<EventTriggerNotification><id>beep</id><notificationMethod>beep</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}

	if ($("#" + szParent).find("#InUpload").prop("checked"))                //上传中心
	{
		szXml += "<EventTriggerNotification><id>center</id><notificationMethod>center</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	if ($("#" + szParent).find("#InFTP").prop("checked"))                //上传FTP
	{
		szXml += "<EventTriggerNotification><id>FTP</id><notificationMethod>FTP</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	if ($("#" + szParent).find("#inLightAudioAlarm").prop("checked"))                //无线声光报警器
	{
		szXml += "<EventTriggerNotification><id>LightAudioAlarm</id><notificationMethod>LightAudioAlarm</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	if ($("#" + szParent).find("#inRecord").prop("checked"))                //触发录像
	{
		szXml += "<EventTriggerNotification><id>record-1</id><notificationMethod>record</notificationMethod><videoInputID>1</videoInputID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//触发报警输出
	for (var i = 1; i <= g_iAlarmOutNum; i++) {
		var szTriggerAlarmOut = "AlarmOutputCheckboxChanO-" + i;
		if ($("#" + szParent).find("#" + szTriggerAlarmOut).prop("checked")) {
			szXml += "<EventTriggerNotification><id>IO-" + i + "</id><notificationMethod>IO</notificationMethod><outputIOPortID>" + i + "</outputIOPortID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
		}
	}
	szXml += "</EventTriggerNotificationList></EventTrigger>";
	var xmlDoc = parseXmlFromStr(szXml);
	var szURL = "";
	if (szType == "PIR") {
		szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/PIR";
	} else if (szType == "callhelp") {
		szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/callhelp";
	} else {
		szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/WLSensors/" + $("#seWLSID").val();
	}

	$.ajax({
		type:"PUT",
		url:szURL,
		data:xmlDoc,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		complete:function (xhr, textStatus) {
			if (szType == "callhelp") {
				SaveState(xhr);
			}
		},
		success:function () {
			if (szType == "callhelp") {
				return;
			}
			setOtherAlarmInfo(szType);
		}
	});
}
/*************************************************
 Function:        getFaceDetectInfo
 Description:    获取人脸侦测报警信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getFaceDetectInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/FaceDetect/1";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#inEnableFaceDetect").prop("checked", $(xmlDoc).find("enabled").eq(0).text() == "true" ? true : false);
			$("#chEnableHighLight").prop("checked", $(xmlDoc).find("highlightsenabled").eq(0).text() == "true" ? true : false);
			g_FaceDetectSenSlider.wsetValue(parseInt($(xmlDoc).find("sensitivityLevel").eq(0).text(), 10));
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#inEnableFaceDetect").prop("checked", false);
			$("#chEnableHighLight").prop("checked", false);
			g_FaceDetectSenSlider.wsetValue(0);
		}
	});
}
/*************************************************
 Function:        getFaceDetectLinkInfo
 Description:    获取人脸侦测报警联动信息信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function getFaceDetectLinkInfo() {
	$("#dvFaceDetect").find("#dvEventLinkage").find(":checkbox").prop("checked", false);
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/facedetection";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			var oNotificationMethod = $(xmlDoc).find("notificationMethod");
			var iMethodNum = oNotificationMethod.length;
			for (var i = 0; i < iMethodNum; i++)//联动信息
			{
				var szMethod = oNotificationMethod.eq(i).text();
				if ("email" == szMethod) {
					$("#dvFaceDetect").find("#InEmail").prop("checked", true);
				}

				if ("beep" == szMethod) {
					$("#dvFaceDetect").find("#InSoundAlarm").prop("checked", true);
				}
				if ("center" == szMethod) {
					$("#dvFaceDetect").find("#InUpload").prop("checked", true);
				}
				if ("FTP" == szMethod) {
					$("#dvFaceDetect").find("#InFTP").prop("checked", true);
				}
				if ("monitorAlarm" == szMethod) {
					$("#dvFaceDetect").find("#InMonitorAlarm").prop("checked", true);
				}
				if ("LightAudioAlarm" == szMethod) {
					$("#dvFaceDetect").find("#inLightAudioAlarm").prop("checked", true);
				}
			}

			var iAnalogOutPut = $(xmlDoc).find("outputIOPortID").length;
			for (j = 0; j < iAnalogOutPut; j++) {
				var iNo = $(xmlDoc).find("outputIOPortID").eq(j).text();
				for (var i = 0; i < g_iAlarmOutNum; i++) {
					if ((i+1) == iNo) {
						iNo = i;
						break;
					}
				}
				$("#dvFaceDetect").find("#AlarmOutputCheckboxChanO-" + (iNo + 1)).prop("checked", true);
			}
			//触发录像通道
			if ($(xmlDoc).find("videoInputID").length > 0) {
				$("#dvFaceDetect").find("#inRecord").prop("checked", true);
			}
			CheackAlarmOutputAllSel();
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:		getFaceDetectSchedule
 Description:	获取人脸侦测计划
 Input:			无
 Output:		无
 return:		无
 *************************************************/
function getFaceDetectSchedule() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/faceDetections/1";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//清空计划
			for (var i = 0; i < 8; i++) {
				for (var j = 0; j < 8; j++) {
					m_szWeek[i][j][0] = "00:00:00";
					m_szWeek[i][j][1] = "00:00:00";
				}
			}

			var xmlScheduleDoc = $(xmlDoc).find("Schedule").eq(0);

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

				var dayofWeek = 0;
				for (var i = 0; i < $(xmlScheduleDoc).find('dayOfWeek').length; i++) {
					dayofWeek = parseInt($(xmlScheduleDoc).find('dayOfWeek').eq(i).text(), 10);
					for (var j = 0; j < 8; j++) {
						if (m_szWeek[dayofWeek - 1][j][0] == '00:00:00' && m_szWeek[dayofWeek - 1][j][1] == '00:00:00') {
							m_szWeek[dayofWeek - 1][j][0] = $(xmlScheduleDoc).find('TimeRange').eq(i).find('beginTime').eq(0).text();
							m_szWeek[dayofWeek - 1][j][1] = $(xmlScheduleDoc).find('TimeRange').eq(i).find('endTime').eq(0).text();
							break;
						}
					}
				}
				if (m_bHolidayEnable) {
					for (var i = 0; i < $(xmlScheduleDoc).find('HolidayBlockList').eq(0).children('TimeBlock').length; i++) {
						for (var j = 0; j < 8; j++) {
							if ((m_szWeek[7][j][0] == '00:00:00' && m_szWeek[7][j][1] == '00:00:00') || (m_szWeek[7][j][0] != '00:00:00' && m_szWeek[7][j][1] == '00:00:00')) {
								m_szWeek[7][j][0] = $(xmlScheduleDoc).find('HolidayBlockList').eq(0).find('beginTime').eq(i).text();
								m_szWeek[7][j][1] = $(xmlScheduleDoc).find('HolidayBlockList').eq(0).find('endTime').eq(i).text();
								break;
							}
						}
					}
				}
			}
			InitDrawSchedule();
		}
	});
}
/*************************************************
Function:		setFaceDetectInfo
Description:	设置人脸侦测信息
Input:			无			
Output:			无
return:			无				
*************************************************/
function setFaceDetectInfo() {
	var szXml = "<?xml version='1.0' encoding='UTF-8'?><FaceDetect><enabled>"+$("#inEnableFaceDetect").prop("checked").toString()+"</enabled><sensitivityLevel>"+g_FaceDetectSenSlider.getValue()+"</sensitivityLevel><highlightsenabled>"+$("#chEnableHighLight").prop("checked").toString()+"</highlightsenabled></FaceDetect>";
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/FaceDetect/1";
	
	var xmlDoc = parseXmlFromStr(szXml);
	$.ajax({
		type:"PUT",
		url: szURL,
		data:xmlDoc,
		processData: false,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");  
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function() {
			//设置计划信息
			var xmlDoc = CreateScheduleDoc("facedetection", "", "");
			var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/faceDetections";
			$.ajax({
				type:"PUT",
				url:szURL,
				data:xmlDoc,
				processData:false,
				beforeSend:function (xhr) {
					xhr.setRequestHeader("If-Modified-Since", "0");
					xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
				},
				complete:function (xhr, textStatus) {
					SaveState(xhr);
				}
			});
		},
		error: function(xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});	
}
/*************************************************
 Function:        setFaceDetectLink
 Description:    设置人脸侦测报警联动信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function setFaceDetectLink() {
	var szXml = "<?xml version='1.0' encoding='UTF-8'?><EventTrigger>";

	szXml += "<id>facedetection</id><eventType>facedetection</eventType><eventDescription>facedetection Event trigger Information</eventDescription><videoInputChannelID>1</videoInputChannelID><dynVideoInputChannelID>1</dynVideoInputChannelID><EventTriggerNotificationList>";

	if ($("#dvFaceDetect").find("#InEmail").prop("checked"))                //邮件联动
	{
		szXml += "<EventTriggerNotification><id>email</id><notificationMethod>email</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}

	if ($("#dvFaceDetect").find("#InSoundAlarm").prop("checked"))            //声音报警
	{
		szXml += "<EventTriggerNotification><id>beep</id><notificationMethod>beep</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}

	if ($("#dvFaceDetect").find("#InUpload").prop("checked"))                //上传中心
	{
		szXml += "<EventTriggerNotification><id>center</id><notificationMethod>center</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	if ($("#dvFaceDetect").find("#InFTP").prop("checked"))                //上传FTP
	{
		szXml += "<EventTriggerNotification><id>FTP</id><notificationMethod>FTP</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	if ($("#dvFaceDetect").find("#inRecord").prop("checked"))                //触发录像
	{
		szXml += "<EventTriggerNotification><id>record-1</id><notificationMethod>record</notificationMethod><videoInputID>1</videoInputID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//触发报警输出
	for (var i = 1; i <= g_iAlarmOutNum; i++) {
		var szTriggerAlarmOut = "AlarmOutputCheckboxChanO-" + i;
		if ($("#dvFaceDetect").find("#" + szTriggerAlarmOut).prop("checked")) {
			szXml += "<EventTriggerNotification><id>IO-" + i + "</id><notificationMethod>IO</notificationMethod><outputIOPortID>" + i + "</outputIOPortID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
		}
	}
	szXml += "</EventTriggerNotificationList></EventTrigger>";
	var xmlDoc = parseXmlFromStr(szXml);
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/facedetection";

	$.ajax({
		type: "PUT",
		url: szURL,
		data: xmlDoc,
		processData: false,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");  
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function() {
			setFaceDetectInfo();
		},
		error: function(xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}
/*************************************************
Function:		getSceneChangeInfo
Description:	获取场景变更侦测信息
Input:			无			
Output:			无
return:			无				
*************************************************/
function getSceneChangeInfo()
{
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/SceneChangeDetection/1";
	$.ajax({
		type: "GET",
		url: szURL,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function(xmlDoc, textStatus, xhr) {
			$("#inEnableSceneChange").prop("checked", $(xmlDoc).find("enabled").eq(0).text() == "true"? true:false);
			g_SceneChangeSenSlider.wsetValue(parseInt($(xmlDoc).find("sensitivityLevel").eq(0).text(), 10));
		},
		error: function(xhr, textStatus, errorThrown) {
			$("#inEnableFaceDetect").prop("checked", false);
			g_SceneChangeSenSlider.wsetValue(1);
		}
	});
}
/*************************************************
Function:		getSceneChangeLinkInfo
Description:	获取人脸侦测报警联动信息信息
Input:			无			
Output:			无
return:			无				
*************************************************/
function getSceneChangeLinkInfo()
{
	$("#dvSceneChange").find("#dvEventLinkage").find(":checkbox").prop("checked", false);
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/scenechangedetection-1";
	$.ajax({
		type: "GET",
		url: szURL,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function(xmlDoc, textStatus, xhr) {
			var oNotificationMethod = $(xmlDoc).find("notificationMethod");
			var iMethodNum = oNotificationMethod.length;
			//联动信息
			for(var i = 0;i < iMethodNum;i++) {
				var szMethod = oNotificationMethod.eq(i).text();
				if ("email" == szMethod) {
					 $("#dvSceneChange").find("#InEmail").prop("checked",true);
				} else if ("beep" == szMethod) {
					 $("#dvSceneChange").find("#InSoundAlarm").prop("checked",true);
				} else if("center" == szMethod) {
					 $("#dvSceneChange").find("#InUpload").prop("checked",true);
				} else if ("FTP" == szMethod) {
					 $("#dvSceneChange").find("#InFTP").prop("checked",true);
				} else if ("monitorAlarm" == szMethod) {
					 $("#dvSceneChange").find("#InMonitorAlarm").prop("checked",true);
				} else if ("LightAudioAlarm" == szMethod) {
					 $("#dvSceneChange").find("#inLightAudioAlarm").prop("checked",true);
				}
			}
				   
			var iAnalogOutPut = $(xmlDoc).find("outputIOPortID").length;   
			for (var j = 0;j < iAnalogOutPut; j++) {
				var iNo = $(xmlDoc).find("outputIOPortID").eq(j).text();
				for (var i = 0; i < g_iAlarmOutNum; i++) {
					if ((i+1) == iNo) {
						iNo = i;
						break;
					}
				}
				$("#dvSceneChange").find("#AlarmOutputCheckboxChanO-" + (iNo + 1)).prop("checked",true);
			}
			CheackAlarmOutputAllSel(); //是否全选
			//触发录像通道
			if($(xmlDoc).find("videoInputID").length > 0) {
				$("#dvSceneChange").find("#TriggerRecordCheckboxChan1").prop("checked",true);
			}
		}
	});
}
/*************************************************
Function:		getSceneChangeSchedule
Description:	获取场景变更侦测计划
Input:			无			
Output:			无
return:			无				
*************************************************/
function getSceneChangeSchedule()
{
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/sceneChangeDetections/1";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//清空计划
			for (var i = 0; i < 8; i++) {
				for (var j = 0; j < 8; j++) {
					m_szWeek[i][j][0] = "00:00:00";
					m_szWeek[i][j][1] = "00:00:00";
				}
			}

			var xmlScheduleDoc = $(xmlDoc).find("Schedule").eq(0);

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

				var dayofWeek = 0;
				for (var i = 0; i < $(xmlScheduleDoc).find('dayOfWeek').length; i++) {
					dayofWeek = parseInt($(xmlScheduleDoc).find('dayOfWeek').eq(i).text(), 10);
					for (var j = 0; j < 8; j++) {
						if (m_szWeek[dayofWeek - 1][j][0] == '00:00:00' && m_szWeek[dayofWeek - 1][j][1] == '00:00:00') {
							m_szWeek[dayofWeek - 1][j][0] = $(xmlScheduleDoc).find('TimeRange').eq(i).find('beginTime').eq(0).text();
							m_szWeek[dayofWeek - 1][j][1] = $(xmlScheduleDoc).find('TimeRange').eq(i).find('endTime').eq(0).text();
							break;
						}
					}
				}
				if (m_bHolidayEnable) {
					for (var i = 0; i < $(xmlScheduleDoc).find('HolidayBlockList').eq(0).children('TimeBlock').length; i++) {
						for (var j = 0; j < 8; j++) {
							if ((m_szWeek[7][j][0] == '00:00:00' && m_szWeek[7][j][1] == '00:00:00') || (m_szWeek[7][j][0] != '00:00:00' && m_szWeek[7][j][1] == '00:00:00')) {
								m_szWeek[7][j][0] = $(xmlScheduleDoc).find('HolidayBlockList').eq(0).find('beginTime').eq(i).text();
								m_szWeek[7][j][1] = $(xmlScheduleDoc).find('HolidayBlockList').eq(0).find('endTime').eq(i).text();
								break;
							}
						}
					}
				}
			}
			InitDrawSchedule();
		}
	});
}
/*************************************************
Function:		setSceneChangeInfo
Description:	设置场景变更侦测
Input:			无			
Output:			无
return:			无				
*************************************************/
function setSceneChangeInfo()
{
	var szXml = "<?xml version='1.0' encoding='UTF-8'?><SceneChangeDetection><id>1</id><enabled>"+$("#inEnableSceneChange").prop("checked").toString()+"</enabled>";
	if (null != g_SceneChangeSenSlider) {
		szXml += "<sensitivityLevel>"+g_SceneChangeSenSlider.getValue()+"</sensitivityLevel>";
	}
	szXml += "</SceneChangeDetection>";
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/SceneChangeDetection/1";
	
	var xmlDoc = parseXmlFromStr(szXml);
	$.ajax({
		type:"PUT",
		url: szURL,
		data:xmlDoc,
		processData: false,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");  
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function() {
			//设置计划信息
			var xmlDoc = CreateScheduleDoc("scenechangedetection", "", "");
			var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/schedules/sceneChangeDetections";
			$.ajax({
				type:"PUT",
				url:szURL,
				data:xmlDoc,
				processData:false,
				beforeSend:function (xhr) {
					xhr.setRequestHeader("If-Modified-Since", "0");
					xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
				},
				complete:function (xhr, textStatus) {
					SaveState(xhr);
				}
			});
		},
		error: function(xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});	
}
/*************************************************
Function:		setSceneChangeLink
Description:	设置场景变更侦测联动信息
Input:			无			
Output:			无
return:			无				
*************************************************/
function setSceneChangeLink()
{
	var szXml = "<?xml version='1.0' encoding='UTF-8'?><EventTrigger>";
	
	szXml += "<id>scenechangedetection-1</id><eventType>scenechangedetection</eventType><eventDescription>exception Information</eventDescription><videoInputChannelID>1</videoInputChannelID><dynVideoInputChannelID>1</dynVideoInputChannelID><EventTriggerNotificationList>";
	//邮件联动
	if($("#dvSceneChange").find("#InEmail").prop("checked")) {
		szXml += "<EventTriggerNotification><id>email</id><notificationMethod>email</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//声音报警
	if($("#dvSceneChange").find("#InSoundAlarm").prop("checked")) {
		szXml += "<EventTriggerNotification><id>beep</id><notificationMethod>beep</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//上传中心
	if($("#dvSceneChange").find("#InUpload").prop("checked")) {
		szXml += "<EventTriggerNotification><id>center</id><notificationMethod>center</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//上传FTP
	if($("#dvSceneChange").find("#InFTP").prop("checked")) {
		szXml += "<EventTriggerNotification><id>FTP</id><notificationMethod>FTP</notificationMethod><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//触发录像
	if($("#dvSceneChange").find("#TriggerRecordCheckboxChan1").prop("checked")) {
		szXml += "<EventTriggerNotification><id>record-1</id><notificationMethod>record</notificationMethod><videoInputID>1</videoInputID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
	}
	//触发报警输出
	for(var i = 1;i <= g_iAlarmOutNum;i++) {
		var szTriggerAlarmOut = "AlarmOutputCheckboxChanO-" + i;
		if($("#dvSceneChange").find("#"+szTriggerAlarmOut).prop("checked")) {
			szXml += "<EventTriggerNotification><id>IO-"+i+"</id><notificationMethod>IO</notificationMethod><outputIOPortID>"+i+"</outputIOPortID><notificationRecurrence>beginning</notificationRecurrence></EventTriggerNotification>";
		}
	}
	szXml += "</EventTriggerNotificationList></EventTrigger>";
	var xmlDoc = parseXmlFromStr(szXml);
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Event/triggers/scenechangedetection-1";

	$.ajax({
		type: "PUT",
		url: szURL,
		data: xmlDoc,
		processData: false,
		beforeSend: function(xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");  
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function() {
			setSceneChangeInfo();
		},
		error: function(xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});	
}