var m_iTimeNum = 0;
var g_szCurFormatId = "";
var g_iNasStartId = 9; //nas起始Id
var g_bRequiredReboot = false;
var m_HDDQuotaXML = null; //记录磁盘配额XML
var g_bMountType = false;
//var g_bSaveHDDQuotaOK = false;  //是否保存磁盘配额成功
/*************************************************
 继承，未完成，wuyang
 *************************************************/
function RecordPlan() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(RecordPlan);
pr(RecordPlan).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	if (window.parent.g_bIsSupportThreeStream) {
		if ($("#selStreamType").children("option").length === 2) {
			$("#selStreamType").append("<option value='103' name='StreamTypeInOpt4'>" + getNodeValue('StreamTypeInOpt4') + "</option>");
		}
	}
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["Storage", "RecordPlan"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
	}, true);
	initRecordPlan();
	$("#TimeScheduleEdit").html("");
	//录像计划
	if ($("#scheduleplan").html() == "") {
		$.ajax({
				url:"params/recordplanschedule.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				async:true,
				success:function (szMsg) {
					$("#scheduleplan").html(szMsg);

					if (g_bSupportPIR) {
						$("#scheduleplan").find("select").append("<option value='pir' name='laPIRAlarm'>" + getNodeValue("laPIRAlarm") + "</option>");
					}

					if (g_bSupportWLS) {
						$("#scheduleplan").find("select").append("<option value='wlsensor' name='laWirelessAlarm'>" + getNodeValue("laWirelessAlarm") + "</option>");
					}

					if (g_bSupportCH) {
						$("#scheduleplan").find("select").append("<option value='callhelp' name='OptCallHelp'>" + getNodeValue("OptCallHelp") + "</option>");
					}
					//人脸侦测
					if (g_bSupportFace) {
						$("#scheduleplan").find("select").append("<option value='facedetection' name='aFaceDetection'>" + getNodeValue("aFaceDetection") + "</option>");
						g_transStack.push(function () {
							$("#scheduleplan").find("select").find("option[name='aFaceDetection']").attr("title", getNodeValue("aFaceDetection"));
						}, true);
					}
					//越界侦测lineDetection
					if (g_bSupportLineDect) {
						$("#scheduleplan").find("select").append("<option value='LineDetection' name='aLineDetecton'>" + getNodeValue("aLineDetecton") + "</option>");
						g_transStack.push(function () {
							$("#scheduleplan").find("select").find("option[name='aLineDetecton']").attr("title", getNodeValue("aLineDetecton"));
						}, true);
					}
					//区域入侵侦测FieldDetection
					if (g_bSupportFieldDect) {
						$("#scheduleplan").find("select").append("<option value='FieldDetection' name='aFieldDetecton'>" + getNodeValue("aFieldDetecton") + "</option>");
						g_transStack.push(function () {
							$("#scheduleplan").find("select").find("option[name='aFieldDetecton']").attr("title", getNodeValue("aFieldDetecton"));
						}, true);
					}
					//音频异常侦测
					if (g_bSupportAudioDect) {
						$("#scheduleplan").find("select").append("<option value='AudioDetection' name='aAudioDetection'>" + getNodeValue("aAudioDetection") + "</option>");
						g_transStack.push(function () {
							$("#scheduleplan").find("select").find("option[name='aAudioDetection']").attr("title", getNodeValue("aAudioDetection"));
						}, true);
					}
					//场景变更侦测
					if (g_bSceneChange) {
						$("#scheduleplan").find("select").append("<option value='scenechangedetection' name='aSceneChange'>" + getNodeValue("aSceneChange") + "</option>");
						g_transStack.push(function () {
							$("#scheduleplan").find("select").find("option[name='aSceneChange']").attr("title", getNodeValue("aSceneChange"));
						}, true);
					}
					//任意一个支持，则需要显示全部报警信息
					if (g_bSupportWLS || g_bSupportPIR || g_bSupportCH || g_bSupportLineDect || g_bSupportFieldDect || g_bSupportAudioDect || g_bSceneChange || g_bSupportFace) {
						$("#scheduleplan").find("select").append("<option value='AllEvent' name='AllEvent'>" + getNodeValue("AllEvent") + "</option>");
					}

					m_iCurWeekDay = 0;
					parent.translator.translatePage(that.getLxd(), $("#scheduleplan")[0]);
				}
			});
	}
}

function DiskInfo() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(DiskInfo);
pr(DiskInfo).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").hide();
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["Storage", "DiskInfo"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
		initDiskInfo();
	}, true);

}

function NAS() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(NAS);
pr(NAS).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["Storage", "NAS"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
	}, true);
	initNasInfo();
}

/*************************************************
 Function:        initStorage
 Description:    初始化存储页面信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function initStorage() {
	//硬盘管理
	$("#selAllDisk").bind("click", function () {
		if (this.checked) {
			$(".seldiskcheck").each(function () {
				if (!$(this).prop("disabled")) {
					$(this).prop("checked", true);
				}
			});
		} else {
			$(".seldiskcheck").each(function () {
				if (!$(this).prop("disabled")) {
					$(this).prop("checked", false);
				}
			});
		}
	});

	$("#nas").children(".nas").each(function (i) {
		$(this).unbind().bind({
			click:function () {
				if (!$(this).hasClass("select")) {
					$(this).siblings(".select").each(function () {
						$(this).removeClass("select");
						$(this).find(".nastwoline").hide();
						//删除编辑框
						$(this).find(".nasline").eq(0).find("span").filter(function (index) {
							return index > 1;
						}).each(function () {
							$(this).html($(this).find(":text").val().replace(/\&/g, '&amp;').replace(/ /g, '&nbsp;'));
						});
						//删除测试按钮
						$(this).find(".nastwoline").eq(0).find(":button").remove();
					});
					if (g_bMountType) {
						$(this).find(".nastwoline").eq(0).show().find("select").change();
					}
					$(this).addClass("select");
					//添加编辑框
					$(this).find(".nasline").eq(0).find("span").filter(function (index) {
						return index > 1
					}).each(function () {
						var oText = $("<input type='text' maxlength='128'/>");
						oText.css({"position":"absolute", "left":($(this).offset().left + 1) + "px", "top":($(this).offset().top + 1) + "px", width:($(this).width() - 1) + "px", height:($(this).height() - 6) + "px"});
						oText.val($(this).text());
						$(this).html("");
						oText.appendTo(this);
					});
					//添加测试按钮和事件
					$('<input type="button" class="button" name="Test" value="'+getNodeValue("Test")+'" />').appendTo($(this).find(".nastwoline").eq(0)).click(function () {
						var oNasOneInput = $(this).parent().prev().find(":input");
						var oNasTwoInput =  $(this).parent().find(":input");
						var szIP = oNasOneInput.eq(0).val();
						var szPath = oNasOneInput.eq(1).val();
						var szMountType = oNasTwoInput.eq(0).val();
						var szUserName = oNasTwoInput.eq(1).val();
						var szPsw = oNasTwoInput.eq(2).val();
						var szXml = "<?xml version='1.0' encoding='UTF-8'?><nasTestDescription>";
						var szIpAddressType = CheckAddressingType(szIP);
						if (szIpAddressType === "hostName") {
							szXml += "<addressingFormatType>hostname</addressingFormatType><hostName>"+szIP+"</hostName>";
						} else if (szIpAddressType === "ipv6Address") {
							szXml += "<addressingFormatType>ipaddress</addressingFormatType><ipv6Address>"+szIP+"</ipv6Address>";
						} else {
							szXml += "<addressingFormatType>ipaddress</addressingFormatType><ipAddress>"+szIP+"</ipAddress>";
						}
						szXml += "<path>"+szPath+"</path>";
						szXml += "<nasType>NFS</nasType>";
						szXml += "<mountType>"+szMountType+"</mountType>";
						if ("SMB/CIFS" == szMountType) {
							szXml += "<userName>"+szUserName+"</userName>";
							if (oCheckPassword.m_szDefaultPassword !== szPsw) {
								szXml += "<password>"+szPsw+"</password>";
							}
						}
						szXml += "</nasTestDescription>";
						var xmlDoc = parseXmlFromStr(szXml);
						var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/nas/test";
						sendNetworkTestInfo(xmlDoc, szURL);
					});
				}
			},
			mouseover:function () {
				if (!$(this).hasClass("select")) {
					$(this).addClass("enter");
				}
			},
			mouseout:function () {
				$(this).removeClass("enter");
			}
		});
	});
	//NAS
	$("#nas").find(".nasline").each(function (i) {
		var iRow = i;

		$(this).find("span").each(function (j) {
			switch (j) {
				case 0:
					$(this).addClass("nasrowfirst");
					break;
				case 1:
					$(this).addClass("nasrowsecond");
					break;
				case 2:
					$(this).addClass("nasrowthird");
					break;
				case 3:
					$(this).addClass("nasrowfouth");
					break;
				default:
					break;
			}
		});
	});
	//密码框
	$("#nas").children(".nas").children(".nastwoline").find(":password").unbind().bind({
		focus:function () {
			if ($(this).parent().parent().find(":text").val() !== "") {
				if ($(this).val() === oCheckPassword.m_szDefaultPassword) {
					$(this).val("");
				}
			}
		},
		blur:function () {
			if ($(this).parent().parent().find(":text").val() !== "") {
				if ($(this).val() === "") {
					$(this).val(oCheckPassword.m_szDefaultPassword);
				}
			}
		}
	});
	//选择框
	$("#nas").children(".nas").children(".nastwoline").find("select").unbind().change(function () {
		if ($(this).val() == "SMB/CIFS") {
			$(this).parent().nextAll().find(":input").prop("disabled", false);
		} else {
			$(this).parent().nextAll().find(":input").prop("disabled", true);
		}
	});
}

/*************************************************
 Function:        GetHDDQuota
 Description:    获取磁盘配额信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetHDDQuota() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/quota/1",
		timeout:15000,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			m_HDDQuotaXML = xmlDoc;

			var iPicPercent = parseInt($(xmlDoc).find('pictureQuotaRatio').eq(0).text(), 10);
			var iVideoPercent = parseInt($(xmlDoc).find('videoQuotaRatio').eq(0).text(), 10);
			var iPicCapacity = (parseInt($(xmlDoc).find('totalPictureVolume').eq(0).text(), 10)/1024).toFixed(2);;
			var iVideoCapacity = (parseInt($(xmlDoc).find('totalVideoVolume').eq(0).text(), 10)/1024).toFixed(2);;
			var iPicCapacityFree = (parseInt($(xmlDoc).find('freePictureQuota').eq(0).text(), 10)/1024).toFixed(2);
			var iVideoCapacityFree = (parseInt($(xmlDoc).find('freeVideoQuota').eq(0).text(), 10)/1024).toFixed(2);
			$("#inImgCapacity").val(iPicCapacity + "GB");  //图片容量
			$("#inImgFreeSpace").val(iPicCapacityFree + "GB"); //图片剩余空间
			$("#inRecordCapacity").val(iVideoCapacity + "GB");  //录像容量
			$("#inRecordFreeSpace").val(iVideoCapacityFree + "GB"); //录像剩余空间

			$("#inCapturePercent").val(iPicPercent); //抓图百分比
			$("#inRecordPercent").val(iVideoPercent); //录像百分比
		},
		error:function () {
		}
	});
}

/*************************************************
 Function:        SetHDDQuota
 Description:    设置磁盘配额信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetHDDQuota() {

	if (!CheackServerIDIntNum($("#inCapturePercent").val(), 'CapturePercentTips', 'laCapturePercent', 0, 100)) {
		return;
	}

	if (!CheackServerIDIntNum($("#inRecordPercent").val(), 'RecordPercentTips', 'laRecordPercent', 0, 100)) {
		return;
	}

	if (m_HDDQuotaXML != null) {
		$(m_HDDQuotaXML).find('videoQuotaRatio').eq(0).text($("#inRecordPercent").val()); //录像百分比
		$(m_HDDQuotaXML).find('pictureQuotaRatio').eq(0).text($("#inCapturePercent").val()); //抓图百分比
	}

	$.ajax({
		type:"PUT",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/quota/1",
		processData:false,
		data:m_HDDQuotaXML,
		complete:function (xhr, textStatus) {
			SaveState(xhr);
		}
	});
}


/*************************************************
 Function:        initDiskInfo
 Description:    初始化硬盘信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function initDiskInfo() {
	if (g_bSupportQuota) {
		$("#SaveConfigBtn").show(); //这里加了磁盘配额所以需要放开保存按钮
		GetHDDQuota();  //获取磁盘配额
	}
	GetDiskInfo();
}

/*************************************************
 Function:        GetDiskInfo
 Description:    获取设备上SD卡信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetDiskInfo() {
	$("#selAllDisk").prop("checked", false);
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage",
		timeout:15000,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			$("#storageDecList").empty();
			var xmlRoot = $(xmlDoc);
			var iHddLen = xmlRoot.find("hdd").length;
			for (var i = 0; i < iHddLen; i++) {
				var szDiskId = xmlRoot.find('id').eq(i).text();
				var szDiskType = TurnDiskType(xmlRoot.find('hddType').eq(i).text());//硬盘类型

				var szDiskCapacity = (parseInt(xmlRoot.find('capacity').eq(i).text(), 10) / 1024).toFixed(2) + "GB";
				var szDiskFreeSpace = (parseInt(xmlRoot.find('freeSpace').eq(i).text(), 10) / 1024).toFixed(2) + "GB";
				var szDiskProperty = TurnHardDiskProperty(xmlRoot.find('property').eq(i).text());
				var szDiskStatus = TurnDiskStatus(xmlRoot.find('status').eq(i).text());//硬盘状态

				insertOneDisk(szDiskId, "hdd", szDiskCapacity, szDiskFreeSpace, szDiskStatus, szDiskType, szDiskProperty);
			}
			var iNasLen = xmlRoot.find("nas").length;
			for (var i = 0; i < iNasLen; i++) {
				var szDiskStatus = xmlRoot.find("nas").eq(i).find('status').eq(0).text();//硬盘状态

				var szDiskId = xmlRoot.find("nas").eq(i).find('id').eq(0).text();
				var szDiskType = TurnDiskType(xmlRoot.find("nas").eq(i).find('nasType').eq(0).text());//硬盘类型

				var szDiskCapacity = (parseInt(xmlRoot.find("nas").eq(i).find('capacity').eq(0).text(), 10) / 1024).toFixed(2) + "GB";
				var szDiskFreeSpace = (parseInt(xmlRoot.find("nas").eq(i).find('freeSpace').eq(0).text(), 10) / 1024).toFixed(2) + "GB";
				var szDiskProperty = TurnHardDiskProperty(xmlRoot.find("nas").eq(i).find('property').eq(0).text());

				insertOneDisk(szDiskId, "nas", szDiskCapacity, szDiskFreeSpace, TurnDiskStatus(szDiskStatus), szDiskType, szDiskProperty);
				if (szDiskStatus == 'offline') {
					$("#nas_" + szDiskId).find(":checkbox").eq(0).prop("disabled", true);
				}
			}
		},
		error:function () {
			//alert(getNodeValue('NetworkErrorTips'));
		},
		complete:function () {
			autoResizeIframe();
		}
	});
}

/*************************************************
 Function:        TurnDiskStatus
 Description:    将硬盘状态转换成文字
 Input:            szDiskStatus:硬盘状态
 Output:            无
 return:            无
 *************************************************/
function TurnDiskStatus(szDiskStatus) {
	if ("ok" == szDiskStatus) {
		return getNodeValue('tipsNormal');
	} else if ("unformatted" == szDiskStatus) {
		return getNodeValue('tipsUnformatted');
	} else if ("error" == szDiskStatus) {
		return getNodeValue('tipsError');
	} else if ("idle" == szDiskStatus) {
		return getNodeValue('tipsIdle');
	} else if ("mismatch" == szDiskStatus) {
		return getNodeValue('tipsMismatch');
	} else if ("offline" == szDiskStatus) {
		return getNodeValue('OffLineTips');
	} else if ("formating" == szDiskStatus) {
		return getNodeValue('tipsFormatting');
	}
	return "";
}

/*************************************************
 Function:        TurnHardDiskProperty
 Description:    将硬盘类型转换成文字
 Input:            strDiskType:硬盘类型
 Output:            无
 return:            无
 *************************************************/
function TurnDiskType(strDiskType) {
	var szDiskType = '';
	switch (strDiskType) {
		case 'SATA':
			szDiskType = getNodeValue('LocalTips');
			break;
		case 'NFS':
			szDiskType = 'NAS';
			break;
		case 'iSCSI':
			szDiskType = 'IP SAN';
			break;
		case 'Virtual Disk':
			szDiskType = getNodeValue('tipsArray');
		default:
			szDiskType = strDiskType;
			break;
	}
	return szDiskType;
}

/*************************************************
 Function:        TurnHardDiskProperty
 Description:    将硬盘属性转换成文字
 Input:            iDiskProperty: 硬盘属性
 Output:            无
 return:            无
 *************************************************/
function TurnHardDiskProperty(iDiskProperty) {
	var szDiskProperty = '';
	if ('RW' == iDiskProperty) {
		szDiskProperty = getNodeValue('tipsRW');
	} else if ('Redund' == iDiskProperty) {
		szDiskProperty = getNodeValue('tipsRedund');
	} else if ('RO' == iDiskProperty) {
		szDiskProperty = getNodeValue('tipsRO');
	}
	return szDiskProperty;
}
/*************************************************
 Function:        insertOneDisk
 Description:    向存储设备列表插入一条设备信息
 Input:            iNo       磁盘号
 szName    名称
 iCap      总容量
 iFreeSpc  剩余容量
 szStatus  状态
 szType    类型
 szProp    属性
 Output:            无
 return:            无
 *************************************************/
function insertOneDisk(iNo, szName, iCap, iFreeSpc, szStatus, szType, szProp) {
	var oDiv = $("<div class='storagelist' id=" + (szName + "_" + iNo) + "><span class='storagerowfirst'><input type='checkbox' class='seldiskcheck'>" + iNo + "</span><span class='storagerowother'>" + iCap + "</span><span class='storagerowother'>" + iFreeSpc + "</span><span class='storagerowother'>" + szStatus + "</span><span class='storagerowother'>" + szType + "</span><span class='storagerowother'>" + szProp + "</span><span class='storagerowlast'></span></div>").appendTo("#storageDecList").bind({
			click:function () {

			},
			mouseover:function () {

			},
			mouseout:function () {

			}
		}).find(":checkbox").eq(0).bind("click", function () {
			var iCheckAble = $(".seldiskcheck").filter(function (index) {
				return !this.disabled;
			});
			iCheckAble.each(function (i) {
				if (!this.checked) {
					$("#selAllDisk").prop("checked", false);
					return false;
				}
				if ((i + 1) >= iCheckAble.length) {
					$("#selAllDisk").prop("checked", true);
				}
			});
		});
	/*parent.$("#dvStringLenTest").html(szProp);
	 if(parent.$("#dvStringLenTest").width() + 5 > $("#storageDecList").find(".storagerowother").eq(4).width()) {
	 $("#" + szName + "_" + iNo).find(".storagerowother").eq(4).attr("title", szProp);
	 }*/
}
/*************************************************
 Function:        FormatSelDisk
 Description:    格式化选中硬盘
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function FormatSelDisk() {
	g_bRequiredReboot = false;  //初始化为false
	szTips1 = getNodeValue('tipsSelectDisk');
	var iCheckLen = $(".seldiskcheck").length;
	var iSel = -1;
	$(".seldiskcheck").each(function (i) {
		if (this.checked && !this.disabled) {
			iSel = i;
			return false;
		}
	});
	if (-1 != iSel) {
		szTips2 = getNodeValue('tipsFormatSelect');
		var bWarning = confirm(szTips2);
		if (bWarning) {
			var oSel = $("#storageDecList").children("div").eq(iSel);
			FormatOneDisk(oSel[0].id.split("_")[0], oSel[0].id.split("_")[1]);   //格式化第一个选中的硬盘
		}
	} else {
		alert(szTips1);
	}
}
/*************************************************
 Function:        FormatOneDisk
 Description:    格式化硬盘
 Input:            szType 硬盘类型
 iId    ID号
 Output:            无
 return:            无
 *************************************************/
function FormatOneDisk(szType, iId) {
	$("#SetResultTips").html('');
	var szTips3 = getNodeValue('jsComplete');
	var szTips4 = getNodeValue('tipsFormatFailed');
	g_szCurFormatId = szType + "_" + iId;
	window.parent.$("#ConfigDivUpdateBlock").show();
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/" + szType + "/" + iId + "/format";
	$.ajax({
		type:"PUT",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		url:szURL,
		timeout:0,
		complete:function (xhr, textStatus) {
			var xmlDoc = xhr.responseXML;
			var state = $(xmlDoc).find('statusCode').eq(0).text();

			/*if("7" == state)	//Reboot Required
			 {
			 g_bRequiredReboot = true;
			 }*/
			if (xhr.status == 403) {
				var szRetInfo = m_szErrorState + m_szError8;
				window.parent.$("#ConfigDivUpdateBlock").hide();
				$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(szRetInfo);
				clearTimeout(m_hFormatClockTime);
				return;
			}
			/*else if(xhr.status == 200)
			 {
			 //选中的磁盘格式化完毕
			 m_iTimeNum = 0;
			 clearTimeout(m_hFormatClockTime);
			 //				if("7" == state)	//Reboot Required
			 //				{
			 //					var szRetInfo = m_szSuccessState + m_szSuccess5;
			 //					$("#"+g_szCurFormatId).find(".storagerowlast").eq(0).html(szRetInfo);
			 //				}
			 //				else
			 {
			 $("#"+g_szCurFormatId).find(".storagerowlast").eq(0).html(szTips3);
			 }
			 }
			 else
			 {
			 m_iTimeNum = 0;
			 clearTimeout(m_hFormatClockTime);
			 $("#"+g_szCurFormatId).find(".storagerowlast").eq(0).html(szTips4);
			 }*/
		}
	});
	m_hFormatClockTime = setTimeout("FormatProgress('" + szType + "', " + iId + ")", 500);
}

/*************************************************
 Function:        FormatProgress
 Description:    定时获取硬盘格式化进度
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function FormatProgress(szType, iId) {
	var szTips3 = getNodeValue('jsComplete');
	var szTips4 = getNodeValue('tipsFormatFailed');

	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/" + szType + "/" + iId + "/formatStatus";
	$.ajax({
		type:"GET",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		url:szURL,
		success:function (xmlDoc, textStatus, xhr) {
			var szTips1 = getNodeValue('tipsFormattingWait');

			var szFormatProgress = parseInt(xmlDoc.documentElement.getElementsByTagName('percent')[0].childNodes[0].nodeValue);
			var IsFormating = xmlDoc.documentElement.getElementsByTagName('formating')[0].childNodes[0].nodeValue;

			if (IsFormating == 'false' && szFormatProgress == 0) {
				m_iTimeNum++;
				if (m_iTimeNum >= 10) {
					$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(getNodeValue('jsNetworkAbnormal'));
				} else {
					m_hFormatClockTime = setTimeout("FormatProgress('" + szType + "', " + iId + ")", 3000);
				}
			} else if (szFormatProgress < 100 && IsFormating == 'true') {  //格式化未完成，不断地获取硬盘格式化进度
				$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(szFormatProgress + '%');
				m_iTimeNum = 0;
				m_hFormatClockTime = setTimeout("FormatProgress('" + szType + "', " + iId + ")", 3000);
			} else if (szFormatProgress == 100 && IsFormating == 'false') {//格式化完一个硬盘的话
				m_iTimeNum = 0;
				$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(szTips3);
				//搜索其他需要格式化的硬盘
				var iListLen = $("#storageDecList").children("div").length;
				if ($("#" + g_szCurFormatId).index() >= (iListLen - 1)) {//所有选中的磁盘均格式化完毕
					setTimeout(function () {
						GetDiskInfo();
						if (g_bSupportQuota) {
							GetHDDQuota();  //获取磁盘配额
						}
						if (g_bRequiredReboot) {
							pr(Maintain).confirmAndRestart();
						}
					}, 2000);             //刷新硬盘信息列表（因为硬盘格式化后，状态会发生变化）
					window.parent.$("#ConfigDivUpdateBlock").hide();
					$("#selAllDisk").prop("checked", false);
					return;
				}
				$("#" + g_szCurFormatId).nextAll().each(function () {
					if ($(this).find(".seldiskcheck").eq(0).prop("checked")) {
						var szTypeName = this.id.split("_")[0];
						var iID = this.id.split("_")[1];
						FormatOneDisk(szTypeName, iID);
						return false;
					} else if (($(this).index() + 1) >= iListLen) {//所有选中的磁盘均格式化完毕
						setTimeout(function () {
							GetDiskInfo();
							if (g_bSupportQuota) {
								GetHDDQuota();  //获取磁盘配额
							}
							if (g_bRequiredReboot) {
								pr(Maintain).confirmAndRestart();
							}
						}, 2000);             //刷新硬盘信息列表（因为硬盘格式化后，状态会发生变化）
						window.parent.$("#ConfigDivUpdateBlock").hide();
						$("#selAllDisk").prop("checked", false);
					}
				});
			}

		},
		error:function (xhr, textStatus, errorThrown) {
			if ("timeout" == textStatus) {
				$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(getNodeValue('jsNetworkAbnormal'));
			} else {
				$("#" + g_szCurFormatId).find(".storagerowlast").eq(0).html(szTips4);
			}
			window.parent.$("#ConfigDivUpdateBlock").hide();
		}
	});
}
/*************************************************
 Function:        initNasInfo
 Description:    初始化网络硬盘信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function initNasInfo() {
	GetNasIdStart();
	GetNFSInfo();
	autoResizeIframe();
}
/*************************************************
 Function:        GetNasIdStart
 Description:    获取nas的起始ID
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetNasIdStart() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/hdd/capabilities";
	$.ajax({
		type:"GET",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		timeout:15000,
		url:szURL,
		success:function (xmlDoc, textStatus, xhr) {
			var oHddList = $(xmlDoc).find("hddList[size]");
			if (oHddList.length > 0) {
				g_iNasStartId = parseInt(oHddList.eq(0).attr("size"), 10) + 1;
			} else {
				g_iNasStartId = 9;
			}
		},
		error:function () {
			g_iNasStartId = 9;
		}
	});
}
/*************************************************
 Function:        GetNFSInfo
 Description:    获取网络硬盘配置（NFS）信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetNFSInfo() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/nas";
	$.ajax({
		type:"GET",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:true,
		timeout:15000,
		url:szURL,
		success:function (xmlDoc, textStatus, xhr) {
			//NAS
			$("#nas").children(".nas").filter(".select").each(function () {
				$(this).removeClass("select");
				$(this).find(".nastwoline").hide();
				//删除编辑框
				$(this).find(".nasline").eq(0).find("span").filter(function (index) {
					return index > 1
				}).each(function () {
					$(this).html($(this).find(":text").val().replace(/\&/g, '&amp;').replace(/ /g, '&nbsp;'));
				});
				//删除测试按钮
				$(this).find(".nastwoline").eq(0).find(":button").remove();
			});
			if ($(xmlDoc).find("supportMountType").length > 0) {
				g_bMountType = true;
			}
			var iNFSNum = $(xmlDoc).find('nas').length;
			var divSet = $("#nas").children(".nas").children(".nasline");
			//清空列表
			divSet.each(function (i) {
				$(this).attr("id", "");
				var oSpan = $(this).children("span");
				oSpan.eq(2).html("");
				oSpan.eq(3).html("");
				$(this).next().find(":input[type]").val("");
			});
			for (var i = 0; i < iNFSNum; i++) {
				var _iId = parseInt($(xmlDoc).find('id').eq(i).text(), 10);
				var _oCurDiv = divSet.eq(_iId - g_iNasStartId);
				_oCurDiv.attr("id", _iId);
				var szIP = "";
				if ("hostname" == $(xmlDoc).find('addressingFormatType').eq(i).text()) {
					szIP = $(xmlDoc).find('hostName').eq(i).text();
				} else {
					try {
						szIP = xmlDoc.documentElement.getElementsByTagName('ipAddress')[i].childNodes[0].nodeValue;
					} catch (oError) {
						szIP = xmlDoc.documentElement.getElementsByTagName('ipv6Address')[i].childNodes[0].nodeValue;
					}
				}
				//挂载方式
				if ($(xmlDoc).find("nas").eq(i).find('mountType').length > 0) {
					_oCurDiv.next().find("select").eq(0).val($(xmlDoc).find("nas").eq(i).find('mountType').eq(0).text());
				}
				//用户名
				if ($(xmlDoc).find("nas").eq(i).find('userName').length > 0) {
					var szUserName = $(xmlDoc).find("nas").eq(i).find('userName').eq(0).text();
					_oCurDiv.next().find(":text").eq(0).val(szUserName);
					//密码
					if ("" != szUserName) {
						_oCurDiv.next().find(":password").eq(0).val(oCheckPassword.m_szDefaultPassword);
					}
				}

				_oCurDiv.children("span").eq(2).text(szIP).attr("title", szIP);

				var szPath = $(xmlDoc).find('path').eq(i).text();
				_oCurDiv.children("span").eq(3).text(szPath).attr("title", szPath);
			}
		},
		error:function (xhr, textStatus, errorThrown) {
			return;
		}
	});
}

/*************************************************
 Function:        SetNFSInfo
 Description:    设置网络硬盘配置（NFS）信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetNFSInfo() {
	//NAS
	$("#nas").children(".select").each(function () {
		$(this).removeClass("select");
		$(this).find(".nastwoline").hide();
		//删除编辑框
		$(this).find(".nasline").eq(0).find("span").filter(function (index) {
			return index > 1
		}).each(function () {
				$(this).html($(this).find(":text").val().replace(/\&/g, '&amp;').replace(/ /g, '&nbsp;'));
		});
		//删除测试按钮
		$(this).find(".nastwoline").eq(0).find(":button").remove();
	});
	var divSet = $("#nas").children(".nas").children(".nasline");

	for (var i = 0; i < 8; i++) {
		var spanSet = divSet.eq(i).children("span");
		if (!((spanSet.eq(2).text() == "") && (spanSet.eq(3).text() == ""))) {
			if (g_bMountType) {
				var szMountType = divSet.eq(i).next().find("select").eq(0).val();
				if ("SMB/CIFS" == szMountType) {
					var szUserName = divSet.eq(i).next().find(":text").eq(0).val();
					var szPassword = divSet.eq(i).next().find(":password").eq(0).val();
					if (!CheckDevUserName(szUserName, "SetResultTips", "geUserName", 0, 32, false)) {
						divSet.eq(i).parent().click();
						return;
					}
					if (szPassword.length == 0) {
						var szPasswordInfo = getNodeValue("gePassword") + getNodeValue("NullTips");
						showErrorTips("SetResultTips", szPasswordInfo, false);
						return;
					}
				}
			}
			if (spanSet.eq(2).text() == '0.0.0.0') {
				showErrorTips("SetResultTips", getNodeValue('DIPAddInvalidTips'), false);
				return;
			}
			if (m_strIpVersion == 'v4') {
				if ((!CheckDIPadd(spanSet.eq(2).text(), 'SetResultTips', 'laServerAdd', false)) || (!CheckFilePathStrLen(spanSet.eq(3).text(), 'SetResultTips', 'laFilePath', (i + 1), 128, false))) {
					return;
				}
			} else if (m_strIpVersion == 'v6') {
				if ((!CheckIPV6add(spanSet.eq(2).text(), 'SetResultTips', 'laServerAdd', false)) || (!CheckFilePathStrLen(spanSet.eq(3).text(), 'SetResultTips', 'laFilePath', (i + 1), 128, false))) {
					return;
				}
			} else {
				if (((!CheckDIPadd(spanSet.eq(2).text(), 'SetResultTips', 'laServerAdd', false)) && (!CheckIPV6add(spanSet.eq(2).text(), 'SetResultTips', 'laServerAdd', false))) || (!CheckFilePathStrLen(spanSet.eq(3).text(), 'SetResultTips', 'laFilePath', (i + 1), 128, false))) {
					return;
				}
			}
		}
	}
	for (var i = 0; i < 7; i++) {
		var spanSet = divSet.eq(i).children("span");
		if (!((spanSet.eq(2).text() == "") && (spanSet.eq(3).text() == ""))) {
			var szIPAddress1 = spanSet.eq(2).text();
			var szDirectory1 = spanSet.eq(3).text();
			for (var j = i + 1; j < 8; j++) {
				var spanSetTemp = divSet.eq(j).children("span");
				if (!((spanSetTemp.eq(2).text() == "") && (spanSetTemp.eq(3).text() == ""))) {
					var szIPAddress2 = spanSetTemp.eq(2).text();
					var szDirectory2 = spanSetTemp.eq(3).text();

					if (szIPAddress1 == szIPAddress2 && szDirectory1 == szDirectory2) {
						showErrorTips("SetResultTips", getNodeValue('jsNoSameNFS'), false);
						divSet.eq(j).click();
						return;
					}
				}
			}
		}
	}
	$("#SetResultTips").html("");

	var xmlDoc = new createxmlDoc();
	var Instruction = xmlDoc.createProcessingInstruction("xml", "version='1.0' encoding='utf-8'");
	xmlDoc.appendChild(Instruction);
	var NASLIST = xmlDoc.createElement("nasList");

	for (var i = 0; i < 8; i++) {
		var spanSetTemp = divSet.eq(i).children("span");
		if (divSet.eq(i).attr("id")) {
			if (spanSetTemp.eq(2).text() == "" && spanSetTemp.eq(3).text() == "") {
				var nas = xmlDoc.createElement("nas");
				var Element = xmlDoc.createElement("id");
				var text = xmlDoc.createTextNode(divSet.eq(i).attr("id"));
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("addressingFormatType");
				text = xmlDoc.createTextNode('ipaddress');
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("ipAddress");
				text = xmlDoc.createTextNode("0.0.0.0");
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("portNo");
				text = xmlDoc.createTextNode('0');
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("nasType");
				text = xmlDoc.createTextNode("NFS");
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("path");
				text = xmlDoc.createTextNode("");
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("property");
				text = xmlDoc.createTextNode("RW");
				Element.appendChild(text);
				nas.appendChild(Element);

				//IP和路径都为空的情况下,清空用户名并选SMB/CIFS会导致设备返回参数错误,删除情况下不需要挂载方式参数
				//挂载方式
				/*if (g_bMountType) {
					var szMountType = divSet.eq(i).next().find("select").eq(0).val();
					Element = xmlDoc.createElement("mountType");
					text = xmlDoc.createTextNode(szMountType);
					Element.appendChild(text);
					nas.appendChild(Element);

					if ("SMB/CIFS" == szMountType) {
						var szUserName = divSet.eq(i).next().find(":text").eq(0).val();
						Element = xmlDoc.createElement("userName");
						text = xmlDoc.createTextNode(szUserName);
						Element.appendChild(text);
						nas.appendChild(Element);

						var szPassword = divSet.eq(i).next().find(":password").eq(0).val();
						if (oCheckPassword.m_szDefaultPassword != szPassword) {
							Element = xmlDoc.createElement("password");
							text = xmlDoc.createTextNode(szPassword);
							Element.appendChild(text);
							nas.appendChild(Element);
						}
					}
				}*/
				NASLIST.appendChild(nas);
			} else {
				var nas = xmlDoc.createElement("nas");
				var Element = xmlDoc.createElement("id");
				var text = xmlDoc.createTextNode(divSet.eq(i).attr("id"));
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("addressingFormatType");
				text = xmlDoc.createTextNode("ipaddress");
				Element.appendChild(text);
				nas.appendChild(Element);

				var strIpAddressType = CheckAddressingType(spanSetTemp.eq(2).text());
				Element = xmlDoc.createElement(strIpAddressType);
				text = xmlDoc.createTextNode(spanSetTemp.eq(2).text());
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("portNo");
				text = xmlDoc.createTextNode('0');
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("nasType");
				text = xmlDoc.createTextNode("NFS");
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("path");
				text = xmlDoc.createTextNode(spanSetTemp.eq(3).text());
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("property");
				text = xmlDoc.createTextNode("RW");
				Element.appendChild(text);
				nas.appendChild(Element);

				//挂载方式
				if (g_bMountType) {
					var szMountType = divSet.eq(i).next().find("select").eq(0).val();
					Element = xmlDoc.createElement("mountType");
					text = xmlDoc.createTextNode(szMountType);
					Element.appendChild(text);
					nas.appendChild(Element);

					if ("SMB/CIFS" == szMountType) {
						var szUserName = divSet.eq(i).next().find(":text").eq(0).val();
						Element = xmlDoc.createElement("userName");
						text = xmlDoc.createTextNode(szUserName);
						Element.appendChild(text);
						nas.appendChild(Element);

						var szPassword = divSet.eq(i).next().find(":password").eq(0).val();
						if (oCheckPassword.m_szDefaultPassword != szPassword) {
							Element = xmlDoc.createElement("password");
							text = xmlDoc.createTextNode(szPassword);
							Element.appendChild(text);
							nas.appendChild(Element);
						}
					}
				}
				NASLIST.appendChild(nas);
			}
		} else {
			if (!(spanSetTemp.eq(2).text() == "" && spanSetTemp.eq(3).text() == "")) {
				var nas = xmlDoc.createElement("nas");

				var Element = xmlDoc.createElement("id");
				var text = xmlDoc.createTextNode(i + g_iNasStartId);
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("addressingFormatType");
				text = xmlDoc.createTextNode("ipaddress");
				Element.appendChild(text);
				nas.appendChild(Element);

				var strIpAddressType = CheckAddressingType(spanSetTemp.eq(2).text());
				Element = xmlDoc.createElement(strIpAddressType);
				text = xmlDoc.createTextNode(spanSetTemp.eq(2).text());
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("portNo");
				text = xmlDoc.createTextNode('0');
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("nasType");
				text = xmlDoc.createTextNode("NFS");
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("path");
				text = xmlDoc.createTextNode(spanSetTemp.eq(3).text());
				Element.appendChild(text);
				nas.appendChild(Element);

				Element = xmlDoc.createElement("property");
				text = xmlDoc.createTextNode("RW");
				Element.appendChild(text);
				nas.appendChild(Element);

				//挂载方式
				if (g_bMountType) {
					var szMountType = divSet.eq(i).next().find("select").eq(0).val();
					Element = xmlDoc.createElement("mountType");
					text = xmlDoc.createTextNode(szMountType);
					Element.appendChild(text);
					nas.appendChild(Element);

					if ("SMB/CIFS" == szMountType) {
						var szUserName = divSet.eq(i).next().find(":text").eq(0).val();
						Element = xmlDoc.createElement("userName");
						text = xmlDoc.createTextNode(szUserName);
						Element.appendChild(text);
						nas.appendChild(Element);

						var szPassword = divSet.eq(i).next().find(":password").eq(0).val();
						if (oCheckPassword.m_szDefaultPassword != szPassword) {
							Element = xmlDoc.createElement("password");
							text = xmlDoc.createTextNode(szPassword);
							Element.appendChild(text);
							nas.appendChild(Element);
						}
					}
				}
				NASLIST.appendChild(nas);
			}
		}
	}

	xmlDoc.appendChild(NASLIST);
	$.ajax({
		type:"PUT",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/nas",
		processData:false,
		data:xmlDoc,
		success:function (xmlDoc, textStatus, xhr) {
			var divSet = $("#nas").children(".nas").children(".nasline");
			divSet.each(function (i) {
				var spanSetTemp = $(this).children("span");
				if (!(spanSetTemp.eq(2).text() == "" && spanSetTemp.eq(3).text() == "")) {
					$(this).attr("id", i + g_iNasStartId);
				} else {
					$(this).attr("id", "");
					spanSetTemp.eq(2).removeAttr("title");
					spanSetTemp.eq(3).removeAttr("title");
				}
			});
		},
		complete:function (xhr, textStatus) {
			SaveState(xhr);
		}
	});
}

/*************************************************
 Function:        CapturePlan
 Description:    抓图计划
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function CapturePlan() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(CapturePlan);
pr(CapturePlan).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	var that = this;
	g_transStack.clear();
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["Events", "CapturePlan"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
	}, true);
	$("#scheduleplan").html("");
	if ($("#TimeScheduleEdit").html() == "") {
		$.ajax({
			url: "params/schedule.asp?version=" + window.parent.global_config.web_version,
			type: "get",
			dataType: "html",
			async: false,
			success:function (szMsg) {
				$("#TimeScheduleEdit").html(szMsg);
			}
		});	
	}
	getCapturePlanAbility();
	getCapturePlanInfo();
	getTimingCaptureSchedule();
	autoResizeIframe();
}