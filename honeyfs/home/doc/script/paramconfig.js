var g_bSupportSNMP = false;
var g_bSupportQoS = false;
var g_bSupport8021x = false;
var g_bSupportCapturePlan = false;
var g_bSupportWIFI = false;       //是否支持WIFI
var g_bSupportTeleCtrl = false;   //是否支持遥控器
var g_bSupportWLS = false;        //是否支持无线门磁
var g_bSupportPIR = false;        //是否支持PIR
var g_bSupportEZVIZ = false;     //是否支持视频7配置

var g_bSupportLineDect = false;      //是否支持越界侦测lineDetection
var g_bSupportFieldDect = false;      //是否支持区域入侵侦测FieldDetection
var g_bSupportDefousDect = false;     //是否支持虚焦检测 DefousDetection
var g_bSupportAudioDect = false;  //是否支持音频异常侦测
var g_bSupportQuota = false;    //是否支持磁盘配额

var g_bSupport485 = false;      //是否支持485
var g_bSupport232 = false;      //是否支持232
var g_bSupportCH = false;       //是否支持呼救报警
var g_bSupportAV = false;       //是否支持匿名访问
var g_bSupportUPnP = false;       //是否支持UPnP
var g_bSupportPicOverlay = false; //是否支持图片叠加
var g_bSupportIPFilter = false;   //是否支持IP过滤
var g_bSupportPlatformAccess = false;
var g_bSupportNetManagerAccess = false;
var g_bSupportVSB = false;
var g_bSupportPlatReset = false;
var g_bSupportROI = false;   //是否支持ROI
var g_bSupportFace = false;  //是否支持人脸侦测
var g_bSupport3G = false;  //是否支持3G
var g_bSceneChange = false; //是否支持场景变更侦测
var g_bSupportPtzPriority = false; //是否支持云台优先级
var g_bSupportService = false;   //是否支持服务
var g_bSupport28181 = false;  //是否支持28181
var g_bSupportWiper = false;//是否支持雨刷
var g_bSupportLinkFocus = false; //是否支持联动聚焦
var g_bSupportPrivacyMask = false; //是否支持隐私遮蔽

var g_iAlarmInNum = 0;  //报警输入个数
var g_iAlarmOutNum = 0; //报警输出个数
var g_bSupportStrobeLamp = false; //是否支持补光灯

var g_bFaceDetectAndLine = true; //人脸侦测与越界侦测是否共存
var g_bFaceDetectAndField = true; //人脸侦测与区域入侵是否共存

var g_oCurrentTab = null;
var g_oMenu = null; // 菜单对象

// 此对象用来优化基本设置与高级设置菜单之间切换的速度
// 还需进一步测试，wuyang
var g_menuRecorder = {
	szCurMenu:"LocalConfig",
	szCurMainMenu:null,
	szLastMenu:null,
	szLastMainMenu:null
}

var g_lxdParamConfig = null; // ParamConfig.xml

var g_HelpWindow = null; //帮助窗口

$.ajaxSetup({
	timeout:30000, //默认超时时间为30秒
	statusCode:{
		401:function () {
			var nowDate = new Date();
			window.parent.location.href = "login.asp?_"+nowDate.getTime();
		}
	}
});

/*************************************************
 Function:        autoResizeIframe
 Description:    配置页面高度自适应
 Input:            无
 无
 Output:            无
 return:            无
 *************************************************/
function autoResizeIframe() {
	if ($.browser.msie && (parseInt($.browser.version, 10) == 7)) {
		setTimeout(function () {
			if ($("#EditAreaContent").height() > 569) {
				window.parent.document.getElementById('content').style.height = $("#EditAreaContent").height() + 86 + "px";
				window.parent.document.getElementById('contentframe').style.height = $("#EditAreaContent").height() + 50 + "px";
				$("#menu").height($("#EditAreaContent").height());
			} else {
				window.parent.document.getElementById('content').style.height = 655 + "px";
				window.parent.document.getElementById('contentframe').style.height = 619 + "px";
				$("#menu").height(569);
			}
		}, 10);
	} else {
		if ($("#EditAreaContent").height() > 569) {
			window.parent.document.getElementById('content').style.height = $("#EditAreaContent").height() + 86 + "px";
			window.parent.document.getElementById('contentframe').style.height = $("#EditAreaContent").height() + 50 + "px";
			$("#menu").height($("#EditAreaContent").height());
		} else {
			window.parent.document.getElementById('content').style.height = 655 + "px";
			window.parent.document.getElementById('contentframe').style.height = 619 + "px";
			$("#menu").height(569);
		}
	}
}
/*************************************************
 Function:        InitInterConfigface
 Description:    初始化配置页面
 Input:            无
 无
 Output:            无
 return:            无
 *************************************************/
function InitInterConfigface() {
	//记录菜单cookie置为空
	$.cookie('page', null);
	m_strIp = m_szHostName;

	m_szUserPwdValue = $.cookie('userInfo' + m_lHttpPort);
	if (m_szUserPwdValue == null) {
		var nowDate = new Date();
		window.parent.location.href = "login.asp?_"+nowDate.getTime();
		return;
	}
	m_strUserName = Base64.decode(m_szUserPwdValue).split(":")[0];
	m_strPassword = Base64.decode(m_szUserPwdValue).split(":")[1];
	window.parent.document.getElementById("curruser").innerHTML = m_strUserName;

	//选中菜单
	window.parent.ChangeMenu(4);

	getUPnPInfo();

	//合并语言资源
	ChangeLanguage(parent.translator.szCurLanguage, false);

	GetNetworkVersion();    //获取设备支持的协议版本

	getDeviceCap();  //获取设备能力

	//初始化菜单树
	g_oMenu = $("#menu").Menu({defaultCur:"1_0"});

	if (window.parent.g_szDeviceType != "IPDome" && window.parent.g_szDeviceType != "IPZoom") {
		g_oMenu.hide("2_3");
	}

	if (!g_bSupportPlatformAccess && !g_bSupportNetManagerAccess && !g_bSupportVSB && !g_bSupportPlatReset) {
		g_oMenu.hide("2_8");
	}

	$(document.body).show();
}
/*************************************************
 Function:        showmenuconfig
 Description:    树中节点选择并跳转不同页面
 Input:        szMenu:子菜单名
 iMode:0获取 1设置
 szMainMenu:主菜单名
 Output:          无
 Return:        无
 *************************************************/
function showmenuconfig(szMenu, iMode, szMainMenu) {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	if (iMode == 0) {
		g_menuRecorder.szCurMenu = szMenu;
		g_menuRecorder.szCurMainMenu = szMainMenu;
		if (g_menuRecorder.szLastMenu !== szMenu) {
			HWP.Stop(0);
		}
	}
	switch ((iMode == 0) ? (szMenu + ":get") : (g_menuRecorder.szCurMenu + ":set")) {
		case "LocalConfig:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/LocalConfig.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					pr(LocalConfig).initCSS();
					g_oCurrentTab = $(".tabs").tabs(".pane", {markCurrent:false});
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
					autoResizeIframe();
				}
			});
			break;
		}
		case "LocalConfig:set":
		{
			ia(LocalConfig).submit();
			break;
		}
		case "System:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				if (szMainMenu === "BaseConfig") {
					g_oCurrentTab.hideTabs([3, 4, 5, 6, 7]);
				} else {
					if (g_bSupport232) {
						g_oCurrentTab.showTab(3);
					}
					if (g_bSupport485) {
						g_oCurrentTab.showTab(4);
					}
					if (g_bSupportTeleCtrl) {
						g_oCurrentTab.showTab(5);
					}
					g_oCurrentTab.showTab(6);
					if (g_bSupportService) {
						g_oCurrentTab.showTab(7);
					}
				}
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/System.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					
					pr(DeviceInfo).initCSS();
					pr(TimeSettings).initCSS();
					pr(Maintain).initCSS();
					pr(Telecontrol).initCSS();
					if (szMainMenu === "BaseConfig") {
						g_oCurrentTab = $("#tabSystem").tabs(".pane", {hideIndexes:[3, 4, 5, 6, 7, 8]});
					} else {
						g_oCurrentTab = $("#tabSystem").tabs(".pane");
						if (!g_bSupport232) {
							g_oCurrentTab.hideTab(3);
						}
						if (!g_bSupport485) {
							g_oCurrentTab.hideTab(4);
						}
						if (!g_bSupportTeleCtrl) {
							g_oCurrentTab.hideTab(5);
						}
						if (!g_bSupportService) {
							g_oCurrentTab.hideTab(7);
						}
						if(!g_bSupportStrobeLamp) {
							g_oCurrentTab.hideTab(8);
						}
					}
					System.tabs = g_oCurrentTab;
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "System:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 0:
					ia(DeviceInfo).submit();
					break;
				case 1: // 不可能到这里
					ia(TimeSettings).submit();
					break;
				case 2: // 不可能到这里
					ia(Maintain).submit();
					break;
				case 3:
					ia(RS232Config).submit();
					break;
				case 4:
					ia(RS485Config).submit();
					break;
				case 6:
					ia(TimeSettings).submitDST();
					break;
				case 7:
					ia(Service).submit();
					break;
				case 8:
					ia(Strobelamp).submit();
					break;
				default:
					break;
			}

			break;
		}
		case "Network:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				if (szMainMenu === "BaseConfig") {
					Network.tabs.hideTabs([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]); //邮件从5.0.4重新回归到网络
				} else {
					Network.tabs.showTabs([2, 3]);

					if (g_bSupportSNMP) {
						Network.tabs.showTab(4);
					}

					if (g_bSupport8021x) {
						Network.tabs.showTab(5);
					}

					if (g_bSupportQoS) {
						Network.tabs.showTab(6);
					}

					Network.tabs.showTab(7);
					if (g_bSupportWIFI) {
						Network.tabs.showTab(8);
					}
					if (g_bSupportUPnP) {
						Network.tabs.showTab(9);
						Network.tabs.showTab(12);
					}

					if (g_bSupport3G) {
						Network.tabs.showTab(10);
					}

					Network.tabs.showTab(11); //邮件
					if (g_bSupport28181) {
						Network.tabs.showTab(13);
					}
					if (g_bSupportEZVIZ) {
						Network.tabs.showTab(14);
					}
				}
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/Network.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					pr(Cfg3G).initCSS(); //初始化3G页面样式
					
					//是否支持高级网络参数
					if (g_bSupportWIFI) {
						g_bSupport8021x = false;
					}
					initNetwork();
					if (szMainMenu === "BaseConfig") {
						Network.tabs = $("#tabNetwork").tabs(".pane", {beforeLeave:Network.beforeLeave, hideIndexes:[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]});
					} else {
						Network.tabs = $("#tabNetwork").tabs(".pane", {beforeLeave:Network.beforeLeave});
						if (!g_bSupportSNMP) {
							Network.tabs.hideTab(4);
						}

						if (!g_bSupport8021x) {
							Network.tabs.hideTab(5);
						}

						if (!g_bSupportQoS) {
							Network.tabs.hideTab(6);
						}

						Network.tabs.showTab(7);
						if (!g_bSupportWIFI) {
							Network.tabs.hideTab(8);
						}
						if (!g_bSupportUPnP) {
							Network.tabs.hideTab(9);
							Network.tabs.hideTab(12);
						}

						if (!g_bSupport3G) {
							Network.tabs.hideTab(10);
						}
						Network.tabs.showTab(11); //邮件

						if (!g_bSupport28181) {
							Network.tabs.hideTab(13);
						}
						if (!g_bSupportEZVIZ) {
							Network.tabs.hideTab(14);
						}
					}
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "Network:set":
		{
			switch (Network.tabs.curTab) {
				case 0:
					SetNetBasicInfo();
					break;
				case 1:
					setPortInfo();
					break;
				case 2:
					SetDDNSInfo();
					break;
				case 3:
					SetPPPOEInfo();
					break;
				case 4:
					SetSNMPInfo();
					break;
				case 5:
					Set8021x();
					break;
				case 6:
					SetQoSInfo();
					break;
				case 7:
					SetFTPInfo();
					break;
				case 8:
					setWIFI();
					break;
				case 9:
					setUPNP();
					break;
				case 10:
					break;
				case 11:
					SetEmailInfo();
					break;
				case 12:
					setNAT();
					break;
                case 13:
                    ia(Cfg28181).SetCfg28181();
                    break;
				case 14:
					ia(EZVIZ).setInfo();
				default:
					break;
			}
			break;
		}
		case "AudioAndVideo:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				if (szMainMenu === "BaseConfig") {
					AudioAndVideo.tabs.hideTab(2);
				} else {
					if (g_bSupportROI) {
						AudioAndVideo.tabs.showTab(2);
					}
				}
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/AudioAndVideo.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					//码率预设几个选项
					$("#constantBitRate").bind({
						focus: function () {
							var that = this;
							var _oDiv = $("<div id='divBitRateArea' style='background-color:#FFFFFF; border:1px solid #828790; position: absolute; left: "+$(this).offset().left+"px; top: "+($(this).offset().top+$(this).height() + 2)+"px; width:"+$(this).outerWidth()+"px;'></div>").appendTo($(document.body));
							var _oSelectOpts = ["1024", "2048", "3072", "4096", "6144", "8192", "16384"];
							_oSelectOpts = $.grep(_oSelectOpts, function(n,i){
								var _iVal = parseInt(n,10);
								return (_iVal >= g_iMinRate && _iVal <= g_iMaxRate);
							});
							for (var i = 0; i < _oSelectOpts.length; i ++) {
								$("<div style='cursor: pointer; height: 22px; line-height: 22px; vertical-align: middle;'>"+_oSelectOpts[i]+"</div>").appendTo(_oDiv).bind({
									mousedown:function () {
										$(that).val($(this).text()).blur();
									},
									mouseover:function () {
										$(this).css("backgroundColor", "#1E90FF");
									},
									mouseout:function () {
										$(this).css("backgroundColor", "");
									}
								});
							}
						},
						blur: function () {
							$("#divBitRateArea").remove();
							CheackServerIDIntNum($('#constantBitRate').val(), 'MaxBitRatetips', 'jsCustonBitRate', g_iMinRate, g_iMaxRate);
						}
					});
					if (window.parent.g_szDeviceType == "IPDome") {
						pr(Roi).initCSS();
					}
					if (szMainMenu === "BaseConfig") {
						AudioAndVideo.tabs = $("#tabAudioAndVideo").tabs(".pane", {hideIndexes:[2]});
					} else {
						AudioAndVideo.tabs = $("#tabAudioAndVideo").tabs(".pane");
						if (!g_bSupportROI) {
							AudioAndVideo.tabs.hideTab(2);
						}
					}
					if (!parent.g_bIsSupportAudio) {
						AudioAndVideo.tabs.hideTab(1);
					}
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "AudioAndVideo:set":
		{
			switch (AudioAndVideo.tabs.curTab) {
				case 0:
					SetVideoInfo();
					break;
				case 1:
					setAudioInfo();
					break;
				case 2:
					ia(Roi).setROIInfo();
					break;
				default:
					break;
			}
			break;
		}
		case "VideoSettings:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				if (szMainMenu === "BaseConfig") {
					g_oCurrentTab.hideTabs([1, 2, 3, 4]);
				} else {
					g_oCurrentTab.showTabs([1, 2]);
					if (window.parent.g_szDeviceType != "IPDome") {
						g_oCurrentTab.showTab(3);
					}
					if (g_bSupportPicOverlay) {
						g_oCurrentTab.showTab(4);
					}
				}
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/VideoSettings.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					ia(DeviceInfo).queryChannelInfo(); //用于获取视频制式
					$("#EditAreaContent").html(msg);
					iColorPicker("divOSDFontColor");
					pr(BaseVideoSettings).initCSS();
					pr(OSDSettings).initCSS();
					pr(TextOverlay).initCSS();
					pr(VideoMask).initCSS();
					pr(PictureOverlay).initCSS();
					m_iPicinform = 1; // 全局变量
					HWP.wnds[0].isPlaying = false;
					if (szMainMenu === "BaseConfig") {
						g_oCurrentTab = $("#tabVideoSettings").tabs(".pane", {beforeLeave:VideoSettings.beforeLeave, hideIndexes:[1, 2, 3, 4]});
					} else {
						g_oCurrentTab = $("#tabVideoSettings").tabs(".pane", {beforeLeave:VideoSettings.beforeLeave});
						if (window.parent.g_szDeviceType == "IPDome") {
							g_oCurrentTab.hideTab(3);
						}
						if (!g_bSupportPicOverlay) {
							g_oCurrentTab.hideTab(4);
						}
					}
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "VideoSettings:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 0: // 不可能到这里
					ia(BaseVideoSettings).submit();
					break;
				case 1:
					ia(OSDSettings).submit();
					break;
				case 2:
					ia(TextOverlay).submit();
					break;
				case 3:
					ia(VideoMask).submit();
					break;
				case 4:
					ia(PictureOverlay).submit();
					break;
				default:
					break;
			}
			break;
		}
		case "User:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				if (szMainMenu === "BaseConfig") {
					g_oCurrentTab.hideTabs([1, 2, 3]);
				} else {
					g_oCurrentTab.showTab(1);
					if (g_bSupportAV) {
						g_oCurrentTab.showTab(2);
					}
					if (g_bSupportIPFilter) {
						g_oCurrentTab.showTab(3);
					}
				}
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/User.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					$.ajax({
						url:"params/userlist.asp?version=" + window.parent.global_config.web_version,
						type:"GET",
						dataType:"html",
						success:function (szMsg) {
							$("#UserPage").html(szMsg);
							if (szMainMenu === "BaseConfig") {
								g_oCurrentTab = $(".tabs").tabs(".pane", {hideIndexes:[1, 2, 3]});
							} else {
								g_oCurrentTab = $(".tabs").tabs(".pane");
								if (!g_bSupportAV) {
									g_oCurrentTab.hideTab(2);
								}
								if (!g_bSupportIPFilter) {
									g_oCurrentTab.hideTab(3);
								}
							}
						}
					});
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "User:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 1:
					ia(RTSPAuth).setRTSPAuthInfo();
					break;
				case 2:
					ia(AnonymousVisit).setAnonymousVisit();
					break;
				case 3:
					ia(IPFilter).saveIPAddressFilter();
					break;
				default:
					break;
			}
			break;
		}
		case "Event:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/Event.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					
					var aHideTabs = [];
					if (null === window.parent.g_bSupportVideoLoss) {
						if (window.parent.g_szDeviceType != "IPDome") {
							aHideTabs.push(2);
						}
					} else {
						if (!window.parent.g_bSupportVideoLoss) {
							aHideTabs.push(2);
						}
					}
					if (0 === g_iAlarmInNum) {
						aHideTabs.push(3);
					}
					if (0 === g_iAlarmOutNum) {
						aHideTabs.push(4);
					}
					if (!g_bSupportWLS && !g_bSupportPIR && !g_bSupportCH) {
						aHideTabs.push(6);
					}
					if (!g_bSupportFace) {
						aHideTabs.push(7);
					}
					if (!g_bSupportAudioDect) {  //是否支持音频异常侦测
						aHideTabs.push(8);
					}

					if (!g_bSupportLineDect) {  //是否支持越界侦测lineDetection
						aHideTabs.push(9);
					}

					if (!g_bSupportFieldDect) {  //是否支持区域入侵侦测FieldDetection
						aHideTabs.push(10);
					}

					if (!g_bSupportDefousDect) {  //是否支持虚焦检测DefousDetection
						aHideTabs.push(11);
					}
					//是否支持场景变更侦测
					if (!g_bSceneChange) {
						aHideTabs.push(12);
					}
					Event.tabs = $("#tabEvent").tabs(".pane", {defaultCur:0, hideIndexes:aHideTabs, beforeLeave:Event.beforeLeave});  //这里主要保护音频异常时钟关闭
					
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "Event:set":
		{
			switch (Event.tabs.curTab) {
				case 0:
					SetMoveDetectInfo();
					break;
				case 1:
					SetBlockAlarmInfo();
					break;
				case 2:
					SetVideoLostInfo();
					break;
				case 3:
					SaveAlarmInInfo();
					break;
				case 4:
					SetAlarmOutInfo();
					break;
				case 5:
					SaveExceptionInfo();
					break;
				case 6:
					/*setOtherAlarmLinkDoc();*/
					break;
				case 7:
					setFaceDetectLink();
					break;
				case 8:
					setAudioDetectInfo();
					break;
				case 9:
					SetLineDectInfo();
					break;
				case 10:
					SetFieldDectInfo();
					break;
				case 11:
					SetDefocusDectInfo();
					break;
				case 12:
					setSceneChangeLink();
					break;
				default:
					break;
			}
			break;
		}
		case "Storage:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/Storage.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig(szMenu, iMode, szMainMenu);
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					if (g_bSupportQuota) {
						$("#divQuotaParam").show();
					}

					initStorage();    //初始化存储页面相关信息
					g_oCurrentTab = $("#tabStorage").tabs(".pane");

					if (!g_bSupportCapturePlan) {
						g_oCurrentTab.tabs.hideTab(3);
					}

					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
				}
			});
			break;
		}
		case "Storage:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 0:
					SetRecordPlanInfo();
					break;
				case 1:
					SetHDDQuota();
					break;
				case 2:
					SetNFSInfo();
					break;
				case 3:
					setCapturePlanInfo();
					break;
				default:
					break;
			}
			break;
		}
		case "PtzCfg:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/ptzCfg.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig("PtzCfg", 0, "AdvanceConfig");
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					initPtzCfg();
					if (window.parent.g_szDeviceType == "IPZoom") {
						g_oCurrentTab = $("#tabPtz").tabs(".pane", {defaultCur:0, hideIndexes:[1, 2, 4, 5, 6, 7, 8, 9]});
						g_menuRecorder.szLastMenu = szMenu;
						g_menuRecorder.szLastMainMenu = szMainMenu;
						$("#ptzBasic").children("div[id!='divSavePowerOff']").hide();
						$("#laSavePowerOff").parent().removeClass("margintop26");
					} else {
						g_oCurrentTab = $("#tabPtz").tabs(".pane", {defaultCur:0, beforeLeave:function () {
							HWP.ClearRegion();
							HWP.SetDrawStatus(false);
							window.parent.$("#dvErrorTips").hide().html("");
						}});
						g_menuRecorder.szLastMenu = szMenu;
						g_menuRecorder.szLastMainMenu = szMainMenu;
						if (!g_bSupportWiper) {
							g_oCurrentTab.hideTab(6);
						}
						if (!window.parent.g_bSupportIntelliTrace) {
							g_oCurrentTab.hideTab(8);
						}
						if (!g_bSupportPtzPriority) {
							g_oCurrentTab.hideTab(9);
						}
						if (!g_bSupportPrivacyMask) {

							g_oCurrentTab.hideTab(4);
						}
					}
				}
			});
			break;
		}
		case "PtzCfg:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 0:
					setPtzBasic();
					break;
				case 1:
					setLimitInfo();
					break;
				case 2:
					break;
				case 3:
					setParkAction();
					break;
				case 4:
					savePrivacyMask();
					break;
				case 5:
					setBasicTimeTasks();
					break;
				case 6:
					setWiper();
					break;
				case 7:
					clearCfg();
					break;
				case 8:
					setIntelTrackInfo();
					break;
				case 9:
					setPtzPriority();
					break;
				default:
					break;
			}
			break;
		}
		case "Platform:get":
		{
			if (g_menuRecorder.szLastMenu === szMenu) {
				g_menuRecorder.szLastMainMenu = szMainMenu;
				return;
			}
			HWP.destory();
			$.ajax({
				url:"params/Platform.asp?version=" + window.parent.global_config.web_version,
				type:"GET",
				dataType:"html",
				error:function () {
					showmenuconfig("Platform", 0, "AdvanceConfig");
				},
				success:function (msg) {
					$("#EditAreaContent").html(msg);
					g_oCurrentTab = $(".tabs").tabs(".pane", {defaultCur:0, beforeLeave:function () {
						$("#SetResultTips").empty();
					}});
					g_menuRecorder.szLastMenu = szMenu;
					g_menuRecorder.szLastMainMenu = szMainMenu;
					if (!g_bSupportPlatformAccess) {
						g_oCurrentTab.hideTab(0);
					}
					if (!g_bSupportNetManagerAccess) {
						g_oCurrentTab.hideTab(1);
					}
					if (!g_bSupportVSB) {
						g_oCurrentTab.hideTab(2);
					}
					if (!g_bSupportPlatReset) {
						g_oCurrentTab.hideTab(3);
					}
				}
			});
			break;
		}
		case "Platform:set":
		{
			switch (g_oCurrentTab.curTab) {
				case 0:
					ia(PlatformAccess).setInfo();
					break;
				case 1:
					ia(NMSAccess).setInfo();
					break;
				case 2:
					ia(VSB).setInfo();
					break;
				default:
					break;
			}
			break;
		}
		default:
		{
			break;
		}
	}//switch end
}

/*************************************************
 Function:        ChangeLanguage
 Description:    改变页面语言
 Input:            lan: 语言
 bCallback: 是否执行翻译回调  默认执行
 Output:            无
 return:            无
 *************************************************/
var g_transStack = new parent.TransStack();
function ChangeLanguage(lan, bCallback) {
	if (arguments.length < 2) {
		bCallback = true;
	}
	var lxd = parent.translator.getLanguageXmlDoc("ParamConfig", lan);
	ChangeVariableLanguage(parent.translator.appendLanguageXmlDoc($(lxd.cloneNode(true)).children("ParamConfig")[0], parent.g_lxdMain)); // 改变配置页面全局变量语言
	g_lxdParamConfig = parent.translator.appendLanguageXmlDoc($(lxd).children("Common")[0], parent.g_lxdMain);
	parent.document.title = parent.translator.translateNode(g_lxdParamConfig, 'laparamCfg');
	$("#SaveConfigBtn").val(parent.translator.translateNode(g_lxdParamConfig, 'laSaveBtn'));
	if (bCallback) {
		g_transStack.translate();
	}
}

/*************************************************
 Function:        ChangeVariableLanguage
 Description:    改变配置页面全局变量语言
 Input:          lxd：LanguageXmlDoc
 Output:            无
 return:            无
 *************************************************/
function ChangeVariableLanguage(lxd) {
	m_szSuccess1 = parent.translator.translateNode(lxd, 'Success1');   	 //成功
	m_szSuccess2 = parent.translator.translateNode(lxd, 'Success2');       //成功需重启
	m_szSuccess3 = parent.translator.translateNode(lxd, 'DeleteSuccTips');  	 //成功
	m_szSuccess4 = parent.translator.translateNode(lxd, 'Success4');       //成功需重启
	m_szSuccess5 = parent.translator.translateNode(lxd, 'Success5');       //成功需重启

	m_szError1 = parent.translator.translateNode(lxd, 'Error1'); 			 //设置失败
	m_szError2 = parent.translator.translateNode(lxd, 'Error2');   		 //获取失败
	m_szError3 = parent.translator.translateNode(lxd, 'Error3');       	 //无效的XML内容
	m_szError4 = parent.translator.translateNode(lxd, 'Error4');   		 //无效的XML格式
	m_szError5 = parent.translator.translateNode(lxd, 'Error5');   		 //无效的操作
	m_szError6 = parent.translator.translateNode(lxd, 'Error6');   		 //设备错误
	m_szError7 = parent.translator.translateNode(lxd, 'Error7');   		 //设备忙
	m_szError8 = parent.translator.translateNode(lxd, 'jsNoOperationRight');  //无权限
	m_szError9 = parent.translator.translateNode(lxd, 'jsNetworkAbnormal');   //网络异常
	m_szError10 = parent.translator.translateNode(lxd, 'Error10');
	m_szError11 = parent.translator.translateNode(lxd, 'Error11');   		 //用户名密码错误
	m_szError12 = parent.translator.translateNode(lxd, 'Error12');  		 //方法不允许
	m_szError13 = parent.translator.translateNode(lxd, 'Error13');  		 //参数错误
	m_szError14 = parent.translator.translateNode(lxd, 'Error14');
	m_szError400 = parent.translator.translateNode(lxd, 'Error400');  	 //网络中断或异常
	m_szError44 = parent.translator.translateNode(lxd, 'Error44');   		 //参数失败
	m_szError55 = parent.translator.translateNode(lxd, 'Error55');
	m_szError66 = parent.translator.translateNode(lxd, 'Error66');
	m_szError77 = parent.translator.translateNode(lxd, 'Error77');

	m_szAsk = parent.translator.translateNode(lxd, 'Ask'); 				 //询问信息
	m_szAsk1 = parent.translator.translateNode(lxd, 'Ask1');				 //删除用户询问信息
	m_szRestartAsk = parent.translator.translateNode(lxd, 'RestartTips');
	m_szRestartSuccess = parent.translator.translateNode(lxd, 'RestartSuccessTips');
	m_szRestartFailed = parent.translator.translateNode(lxd, 'RestartFailedTips');
	m_szExit = parent.translator.translateNode(lxd, 'exit');
}
/*************************************************
 Function:        isSupportQoS
 Description:    是否支持QoS
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportQoS() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/System/Network/qos/dscp";
	$.ajax({
			type:"GET",
			url:szURL,
			async:false,
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function () {
				g_bSupportQoS = true;
				if (Network.tabs != null && g_menuRecorder.szCurMainMenu == 'AdvanceConfig') {
					Network.tabs.showTab(6);
				}
			},
			error:function () {
				g_bSupportQoS = false;
				if (Network.tabs != null) {
					Network.tabs.hideTab(6);
				}
			}
		});
}
/*************************************************
 Function:        isSupportCapturePlan
 Description:    是否支持抓图配置
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportCapturePlan() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Snapshot/channels/1",
		timeout:15000,
		async:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function () {
			g_bSupportCapturePlan = true;
		},
		error:function () {
			g_bSupportCapturePlan = false;
		}
	});
}
/*************************************************
 Function:        isSupport232
 Description:    是否支持232和485配置
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupport232And485() {
	$.ajax({
			type:"GET",
			url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Serial/ports",
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			async:false,
			success:function (xmlDoc, textStatus, xhr) {
				var oSerialPorts = $(xmlDoc).find("SerialPort");
				var szIdSet = [];
				for (var i = 0; i < oSerialPorts.length; i++) {
					szIdSet.push(oSerialPorts.eq(i).find("serialPortType").eq(0).text());
				}
				if ($.inArray("RS485", szIdSet) < 0) {
					g_bSupport485 = false;
				} else {
					g_bSupport485 = true;
				}
				if ($.inArray("RS232", szIdSet) < 0) {
					g_bSupport232 = false;
				} else {
					g_bSupport232 = true;
				}
				if (System.tabs != null && g_menuRecorder.szCurMainMenu == 'AdvanceConfig') {
					if (g_bSupport485) {
						System.tabs.showTab(4);
					}
					if (g_bSupport232) {
						System.tabs.showTab(3);
					}
				}
			},
			error:function (xhr, textStatus, errorThrown) {
				g_bSupport232 = false;
				g_bSupport485 = false;
				if (System.tabs != null) {
					System.tabs.hideTabs([3, 4]);
				}
			}
		});
}
/*************************************************
 Function:        isSupportAnonymousVisit
 Description:    是否匿名访问
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function isSupportAnonymousVisit() {
	$.ajax({
			type:"GET",
			url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Security/UserPermission/anonymouslogin",
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			async:false,
			success:function (xmlDoc, textStatus, xhr) {
				g_bSupportAV = true;
			},
			error:function (xhr, textStatus, errorThrown) {
				g_bSupportAV = false;
			}
		});
}
/*************************************************
 Function:        isSupportPicOverlay
 Description:    是否支持图片叠加
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportPicOverlay() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/image",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupportPicOverlay = true;
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupportPicOverlay = false;
		}
	});
}
/*************************************************
 Function:        isSupportQuota
 Description:    是否支持磁盘配额配置
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportQuota() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/Storage/quota",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupportQuota = true;
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupportQuota = false;
		}
	});
}
/*************************************************
 Function:        isSupportPtzPriority
 Description:    是否支持云台优先级配置
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportPtzPriority() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/PTZCtrl/channels/1/ptzpriority",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupportPtzPriority = true;
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupportPtzPriority = false;
		}
	});
}
/*************************************************
 Function:        tabsCheck(objTabs)
 Description:    检查下tabs是否需要改变高度或者选中效果
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function tabsCheck(objTabs) {
	if (typeof(objTabs) == 'undefined' || objTabs == null || objTabs == "" || objTabs.tabs == null) {
		return;
	}
	if (objTabs.hasClass("increaseHeigh")) {
		return;
	}
	var container = objTabs;
	var iLen = 0;
	try {
		iLen = container.tabs.length;
	} catch (ex) {
		iLen = 0;
	}
	var m_tabsAllWidth = 0;
	for (var i = 0; i < iLen; i++) {
		if (!container.tabs.eq(i).is(":hidden")) {  //隐藏的不算
			m_tabsAllWidth += container.tabs.eq(i).parent().outerWidth();
			m_tabsAllWidth += 2;  //每个中间有个2PX间隔
		}
	}
	if (iLen > 0) {
		m_tabsAllWidth -= 2;  //最后一个不算间隔
		var _iEditAreaWidth = $("#EditAreaContent").width();
		if (m_tabsAllWidth > 2 * _iEditAreaWidth) {
			container.tabsExtend(2);
		} else if (m_tabsAllWidth >= _iEditAreaWidth) {
			container.tabsExtend(1);
		} else {
			container.tabsExtend(0);
		}
		autoResizeIframe();
	}

	//objTabs.bChecked = true;  //标记检测过了

}
/*************************************************
 Function:       showHelp
 Description:    显示帮助页面
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function showHelp(szType) {
	var iWidth = 500;
	var iHeight = 300;
	var szLanguage = $.cookie("language");
	if (g_HelpWindow && g_HelpWindow.open && !g_HelpWindow.closed) {
		g_HelpWindow.close();
	}
	g_HelpWindow = window.open("help.asp?version=" + window.parent.global_config.web_version + "&type="+szType+"&language="+$.cookie("language"), 'Help', 'height='+iHeight+',width='+iWidth+',top=180,left=200,toolbar=no,menubar=no,scrollbars=no,resizable=no,location=no,status=no');
}
/*************************************************
 Function:       getDeviceCap
 Description:    获取设备能力
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function getDeviceCap() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/capabilities",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			//报警输入输出个数
			g_iAlarmInNum = parseInt($(xmlDoc).find("IOCap").eq(0).find("IOInputPortNums").eq(0).text(), 10);
			g_iAlarmOutNum = parseInt($(xmlDoc).find("IOCap").eq(0).find("IOOutputPortNums").eq(0).text(), 10);
			g_bSupportStrobeLamp = !!($(xmlDoc).find("IOCap").eq(0).find("isSupportStrobeLamp").eq(0).text() === "true");
			//最大用户个数
			m_iMaxUser = parseInt($(xmlDoc).find("SecurityCap").eq(0).find("supportUserNums").eq(0).text(), 10);
			//网络
			var oNetworkCap = $(xmlDoc).find("NetworkCap").eq(0);
			g_bSupportSNMP = oNetworkCap.find("SnmpCap").eq(0).find("isSupport").eq(0).text() == "true";
			g_bSupportUPnP = oNetworkCap.find("isSupportUpnp").eq(0).text() == "true";       //是否支持UPnP
			g_bSupport8021x = oNetworkCap.find("isSupport802_1x").eq(0).text() == "true";
			g_bSupportWIFI = oNetworkCap.find("isSupportWireless").eq(0).text() == "true";       //是否支持WIFI
			g_bSupportIPFilter = oNetworkCap.find("isSupportIPFilter").eq(0).text() == "true";  //是否支持IP过滤
			isSupportQoS();        //是否支持QoS
			isSupport28181();      //是否支持28181
			g_bSupportEZVIZ = oNetworkCap.find("isSupportEZVIZ").eq(0).text() == "true";  //是否支持视频7配置

			//平台参数
			var oMegaPlatform =  $(xmlDoc).find("MegaPlatformCap").eq(0);
			if (oMegaPlatform.length) {
				g_bSupportPlatformAccess = oMegaPlatform.find("isSupportPlatformAccess").eq(0).text() == "true";
				g_bSupportNetManagerAccess = oMegaPlatform.find("isSupportNetManagerAccess").eq(0).text() == "true";
				g_bSupportVSB = oMegaPlatform.find("isSupportVSB").eq(0).text() == "true";
				g_bSupportPlatReset = oMegaPlatform.find("isSupportPlatReset").eq(0).text() == "true";
			}

			//无线报警
			var oWLAlarmCap = $(xmlDoc).find("WLAlarmCap").eq(0);
			g_bSupportTeleCtrl = oWLAlarmCap.find("isSupportWLSensors").eq(0).text() == "true";   //是否支持遥控器，与无线门磁是同一个能力
			g_bSupportWLS = oWLAlarmCap.find("isSupportWLSensors").eq(0).text() == "true";     //是否支持无线门磁
			g_bSupportPIR = oWLAlarmCap.find("isSupportPIR").eq(0).text() == "true";           //是否支持PIR
			g_bSupportCH = oWLAlarmCap.find("isSupportCallHelp").eq(0).text() == "true";       //是否支持呼救报警
			//Smart
			var oSmartCap = $(xmlDoc).find("SmartCap").eq(0);
			g_bSupportROI = oSmartCap.find("isSupportROI").eq(0).text() == "true";   //是否支持ROI
			g_bSupportFace = oSmartCap.find("isSupportFaceDetect").eq(0).text() == "true";  //是否支持人脸侦测
			g_bSupportLineDect = oSmartCap.find("isSupportLineDetection").eq(0).text() == "true";      //是否支持越界侦测lineDetection
			g_bSupportFieldDect = oSmartCap.find("isSupportFieldDetection").eq(0).text() == "true";      //是否支持区域入侵侦测FieldDetection
			g_bSupportDefousDect = oSmartCap.find("isSupportDefocusDetection").eq(0).text() == "true";     //是否支持虚焦检测 DefousDetection
			g_bSupportAudioDect = oSmartCap.find("isSupportAudioDetection").eq(0).text() == "true";  //是否支持音频异常侦测
			g_bSceneChange = oSmartCap.find("isSupportSceneChangeDetection").eq(0).text() == "true"; //是否支持场景变更侦测
			//事件联动能力
			g_bSupportLinkFocus = $(xmlDoc).find("EventCap").eq(0).find("isSupportTriggerFocus").eq(0).text() == "true";
			//存储
			isSupportQuota();    //是否支持磁盘配额
			isSupportCapturePlan();//是否支持抓图配置
			//云台
			isSupportPtzPriority();  //是否支持云台优先级
			isSupportWiper();       //是否支持雨刷
			isSupportPrivacyMask()	//是否支持隐私遮蔽
			
			isSupport232And485();      //是否支持485和是否支持232
			isSupportAnonymousVisit(); //是否支持匿名访问
			isSupportPicOverlay();     //是否支持图片叠加

			g_bSupport3G = false;  //不支持支持3G
			
			isSupportService();  //是否支持服务

			getPrivateCap(); //获取私有能力
		}
	});
}
/*************************************************
 Function:       getPrivateCap
 Description:    获取私有能力
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function getPrivateCap() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_szHostName + ":" + m_lHttpPort + "/SDK/MutualCap",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bFaceDetectAndLine = $(xmlDoc).find("faceDetectAndLineDetection").eq(0).text() == "true";
			g_bFaceDetectAndField = $(xmlDoc).find("faceDetectAndFieldDetection").eq(0).text() == "true";
		}
	});
}
/*************************************************
 Function:       isSupportService
 Description:    是否支持服务配置
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function isSupportService() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Network/telnetd",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupportService = true;
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupportService = false;
		}
	});
}
/*************************************************
 Function:       isSupport28181
 Description:    是否支持28181配置
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function isSupport28181() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Network/SIP",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupport28181 = true;
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupport28181 = false;
		}
	});
}
/*************************************************
 Function:        isSupportWiper
 Description:    是否支持场景变更侦测
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportWiper() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/PTZCtrl/channels/1/Wiper",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		complete:function (xhr, textStatus) {
			if (xhr.status === 200) {
				g_bSupportWiper = true;
			} else {
				g_bSupportWiper = false;
			}
		}
	});
}
/*************************************************
 Function:        isSupportPrivacyMask
 Description:    是否支持隐私遮蔽
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportPrivacyMask() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/privacyMask",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		complete:function (xhr, textStatus) {
			if (xhr.status === 200) {
				g_bSupportPrivacyMask = true;
			} else {
				g_bSupportPrivacyMask = false;
			}
		}
	});
}
/*************************************************
 Function:       sendNetworkTestInfo
 Description:    发送网络测试信息
 Input:          xmlDoc xml内容
 szURL 发送路径
 Output:         无
 return:         无
 *************************************************/
function sendNetworkTestInfo(xmlDoc, szURL) {
	$.ajax({
		type:"POST",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			//window.parent.$("#ConfigDivUpdateBlock").show();
			$("#divMsg").modal();
			$("#divMsgContent").html(m_szWaitState + getNodeValue("Testing"));
			$("#btnOK").hide();
		},
		processData:false,
		data:xmlDoc,
		success:function (xmlDoc, textStatus, xhr) {
			var szTips = getNodeValue("TestFailed");
			var szErrrorDes = $(xmlDoc).find("errorDescription").eq(0).text();
			switch (szErrrorDes) {
				case "ok":
					szTips = getNodeValue("TestSuccess");
					break;
				case "connect server fail":
					szTips = getNodeValue("ConnectServerFail");
					break;
				case "no nas directory":
					szTips = getNodeValue("NoNasDirectory");
					break;
				case "no permission":
					szTips = getNodeValue("NoNasPermission");
					break;
				case "no dns":
					szTips = getNodeValue("NoDns");
					break;
				case "no gateway":
					szTips = getNodeValue("NoGateway");
					break;
				case "password error":
					szTips = getNodeValue("PasswordError");
					break;
				case "exchange server fail":
					szTips = getNodeValue("ExchangeServerFail");
					break;
				case "create directory failed":
					szTips = getNodeValue("CreateDirectoryFail");
					break;
				case "no write permission":
					szTips = getNodeValue("NoWritePermission");
					break;
				default :
					break;
			}
			$("#divMsgContent").html(szTips);
		},
		error:function (xhr, textStatus, errorThrown) {
			$("#divMsgContent").html(getNodeValue("TestFailed"));
		},
		complete:function (xhr, textStatus) {
			$("#btnOK").show();
			//window.parent.$("#ConfigDivUpdateBlock").hide();
		}
	});
}