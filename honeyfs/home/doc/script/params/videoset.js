var g_szVideoInfoXml = "";
var g_IsSupportCodecCom = false; //是否支持编码复杂度
var g_oSliderAudioSlider = null;
var g_oSliderAudioOutSlider = null;
var g_oSmoothSlider = null; //码流平滑滚动条
var g_bSmoothSupConstBiteRate = false;
var g_bSmoothSupVariBiteRate = false;
var AudioAndVideo = {
	tabs:null   // 保存音视频配置页面的tabs对象引用
};
/*************************************************
 继承，未完成，wuyang
 *************************************************/
function Video() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(Video);
pr(Video).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["VideoAudio", "Video"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
	}, true);
	initVideoSetting();
}
/*************************************************
 Function:        initCSS
 Description:    初始化页面样式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
pr(Video).initCSS = function () {
	$('#divVideo').children("div:visible").each(function (i) {
		$(this).removeClass();
		if (i % 2 == 0) {
			$(this).addClass('subparamswhite');
		} else {
			$(this).addClass('subparamsgray');
		}
	});
}
/*************************************************
 Function:        changeVideoCodeType
 Description:    改变编码方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
pr(Video).changeVideoCodeType = function () {
	if ($('#videoCodecType').val() == 'H.264') {
		if (g_IsSupportCodecCom) {
			$('#CodecComplexity_tr').show();
		}
		if ($("#divSVC").data("supportShow")) {
			$("#divSVC").show();
		}
		if ($("#videoQualityControlType").val() == "cbr") {
			if (g_bSmoothSupConstBiteRate) {
				$("#divSmooth").show();
			} else {
				$("#divSmooth").hide();
			}
		} else {
			if (g_bSmoothSupVariBiteRate) {
				$("#divSmooth").show();
			} else {
				$("#divSmooth").hide();
			}
		}
	} else {
		$('#CodecComplexity_tr').hide();
		$("#divSVC").hide();
		$("#divSmooth").hide();
	}
	this.initCSS();
}

function Audio() {
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(Audio);
pr(Audio).update = function () {
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["VideoAudio", "Audio"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
	}, true);
	initAudio();
}
function Roi() {
	this.m_iNorScreenWidth = 1000;
	this.m_iNorScreenHeight = 1000;
	this.m_oXml = null;
	SingletonInheritor.implement(this);
}
SingletonInheritor.declare(Roi);
pr(Roi).update = function () {
	var szInfo = parent.translator.translateNode(this.getLxd(), 'laPlugin');
	if (checkPlugin('1', szInfo, 1, 'privacymask', 0)) {
		if (!CompareFileVersion()) {
			UpdateTips();
		}

		if (!g_bIsIE) {
			HWP.Stop(0);
		}
		//开预览
		if (!HWP.wnds[0].isPlaying) {
			setTimeout(function () {
				if (HWP.Play() !== 0) {
					alert(getNodeValue("previewfailed"));
				}
			}, 100);
		}
	}
	window.parent.$("#dvErrorTips").hide().html("");
	$("#SetResultTips").html("");
	$("#SaveConfigBtn").show();
	g_transStack.clear();
	var that = this;
	g_transStack.push(function () {
		that.setLxd(parent.translator.getLanguageXmlDoc(["VideoAudio", "ROI"]));
		parent.translator.appendLanguageXmlDoc(that.getLxd(), g_lxdParamConfig);
		parent.translator.translatePage(that.getLxd(), document);
		changePTZLan();
	}, true);
	this.initROI();
}
var g_iMinRate = 0;
var g_iMaxRate = 0;
var m_iResolution = "704*576";
var g_iMinIntervalFrameI = 0;
var g_iMaxIntervalFrameI = 0;
/*************************************************
 Function:       getVideoDynamicCap
 Description:    获取动态能力
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function getVideoDynamicCap() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1" + $('#StreamTypeIn').val() + "/dynamicCap",
		async:false,
		timeout:15000,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			if ($(xmlDoc).find("ResolutionAvailableDscriptor").length > 0) {
				//与分辨率关联
				$("#videoResolution").unbind().change(function () {
					var opt = $(xmlDoc).find('ResolutionAvailableDscriptor').eq(this.selectedIndex).find("supportedFrameRate").eq(0).text().split(",");
					var oldVal = $("#maxFrameRate").val();
					$("#maxFrameRate").empty();
					var imaxFrameRate = 0;
					for (i = 0; i < opt.length; i++) {
						imaxFrameRate = parseInt(opt[i]);
						if (imaxFrameRate >= 100) {
							imaxFrameRate /= 100;
							$("<option value='" + opt[i] + "'>" + imaxFrameRate + "</option>").appendTo("#maxFrameRate");
						} else {
							imaxFrameRate = Math.floor(100 / imaxFrameRate);
							$("<option value='" + opt[i] + "'>1/" + imaxFrameRate + "</option>").appendTo("#maxFrameRate");
						}
					}
					$("#maxFrameRate").val(oldVal);
				});
			}
			if ($(xmlDoc).find("CBRCap").eq(0).find("isSupportSmooth").length > 0) {
				g_bSmoothSupConstBiteRate = $(xmlDoc).find("CBRCap").eq(0).find("isSupportSmooth").eq(0).text() == "true";
			}
			if ($(xmlDoc).find("VBRCap").eq(0).find("isSupportSmooth").length > 0) {
				g_bSmoothSupVariBiteRate = $(xmlDoc).find("VBRCap").eq(0).find("isSupportSmooth").eq(0).text() == "true";
			}
			//码流平滑
			if ($(xmlDoc).find('smoothing').length > 0) {
				$("#divSmooth").show();
				if ($("#divSmoothSlider").html() == "" || g_oSmoothSlider === null) {
					var _iSmoothLevelMin = parseInt($(xmlDoc).find('smoothing').eq(0).attr("min"), 10);
					var _iSmoothLevelMax = parseInt($(xmlDoc).find('smoothing').eq(0).attr("max"), 10);

					g_oSmoothSlider = new neverModules.modules.slider({
						targetId:"divSmoothSlider",
						sliderCss:"imageslider1",
						barCss:"imageBar2",
						boxCss:"boxBar1",
						bBox:true,
						min:_iSmoothLevelMin,
						max:_iSmoothLevelMax,
						step:10
					});
					g_oSmoothSlider.create();
					g_oSmoothSlider.setTitle(getNodeValue("Clear") + "<->" + getNodeValue("Smooth"));
				}
				g_oSmoothSlider.wsetValue(parseInt($(xmlDoc).find('smoothing').eq(0).text(), 10));
			}
		}
	});
}
/*************************************************
 Function:        GetVideoAbility
 Description:    获取视频信息能力集
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetVideoAbility() {
	$("#SetResultTips").html("");
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1" + $('#StreamTypeIn').val() + "/capabilities",
		async:false,
		timeout:15000,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//逐行和隔行
			if ($(xmlDoc).find('videoScanType').length > 0) {
				var videoScanType = $(xmlDoc).find('videoScanType').eq(0).attr("opt").split(",");
			} else {
				var videoScanType = "";
			}
			//分辨率
			$("#videoResolution").empty();
			var videoResolutionW = $(xmlDoc).find('videoResolutionWidth').eq(0).attr("opt").split(",");
			var videoResolutionY = $(xmlDoc).find('videoResolutionHeight').eq(0).attr("opt").split(",");
			var szOptionInfo = "";
			for (i = 0; i < videoResolutionW.length; i++) {
				if ((videoResolutionW[i] == "1920" && videoResolutionY[i] == "1080") || (videoResolutionW[i] == "1280" && videoResolutionY[i] == "720")) {
					if (videoScanType != "") {
						for (var j = 0; j < videoScanType.length; j++) {
							if (videoScanType[j] == "progressive") {
								szOptionInfo = "<option value ='" + videoResolutionW[i] + "*" + videoResolutionY[i] + "P'>" + videoResolutionW[i] + "*" + videoResolutionY[i] + "P</option>";
							} else if (videoScanType[j] == "interlaced") {
								szOptionInfo = "<option value ='" + videoResolutionW[i] + "*" + videoResolutionY[i] + "I'>" + videoResolutionW[i] + "*" + videoResolutionY[i] + "I</option>";
							}
						}
					} else {
						szOptionInfo = "<option value ='" + videoResolutionW[i] + "*" + videoResolutionY[i] + "'>" + videoResolutionW[i] + "*" + videoResolutionY[i] + "</option>";
					}
				} else {
					szOptionInfo = "<option value ='" + videoResolutionW[i] + "*" + videoResolutionY[i] + "'>" + videoResolutionW[i] + "*" + videoResolutionY[i] + "</option>";
				}
				$(szOptionInfo).appendTo("#videoResolution");
			}
			//视频帧率
			$("#maxFrameRate").empty();
			var maxFrameRate = $(xmlDoc).find('maxFrameRate').eq(0).attr("opt").split(",");
			var imaxFrameRate = 0;
			for (i = 0; i < maxFrameRate.length; i++) {
				imaxFrameRate = parseInt(maxFrameRate[i]);
				if (imaxFrameRate >= 100) {
					imaxFrameRate /= 100;
					$("<option value='" + maxFrameRate[i] + "'>" + imaxFrameRate + "</option>").appendTo("#maxFrameRate");
				} else {
					imaxFrameRate = Math.floor(100 / imaxFrameRate);
					$("<option value='" + maxFrameRate[i] + "'>1/" + imaxFrameRate + "</option>").appendTo("#maxFrameRate");
				}
			}
			//图像质量
			var fixedQuality = "";
			if ($(xmlDoc).find('fixedQuality').eq(0).attr("opt")) {
				fixedQuality = $(xmlDoc).find('fixedQuality').eq(0).attr("opt").split(",");
			}
			if (fixedQuality.length > 0) {
				document.getElementById("fixedQuality").options.length = 0;
				var ifixedQuality = 0;
				szOptionInfo = '';
				for (i = 0; i < fixedQuality.length; i++) {
					szOptionInfo += "<option value ='" + fixedQuality[i] + "' name='fixedQualityOpt" + (fixedQuality.length - i) + "'>" + getNodeValue('fixedQualityOpt' + (fixedQuality.length - i)) + "</option>";
				}
				$(szOptionInfo).appendTo("#fixedQuality");
			}
			//码率
			g_iMinRate = parseInt($(xmlDoc).find('constantBitRate').eq(0).attr("min"), 10);
			g_iMaxRate = parseInt($(xmlDoc).find('constantBitRate').eq(0).attr("max"), 10);

			if (g_iMinRate == g_iMaxRate) {
				$("#constantBitRate").prop('disabled', true);
				$("#RangeTips").html();
			} else {
				$("#constantBitRate").prop('disabled', false);
				$("#RangeTips").html("(" + getNodeValue('RangeTips') + ":" + g_iMinRate + "-" + g_iMaxRate + ")");
			}
			//码流类型
			var StreamTypeLength = document.getElementById('StreamType').length;
			if ($(xmlDoc).find('Audio').length > 0) {
				if (StreamTypeLength == 1) {
					$("<option value='1'>" + getNodeValue('StreamTypeOpt2') + "</option>").appendTo("#StreamType");
				}
			} else {
				if (StreamTypeLength == 2) {
					document.getElementById('StreamType').remove(1);
				}
			}

			//编码类型
			document.getElementById("videoCodecType").options.length = 0;
			var CodecType = $(xmlDoc).find('videoCodecType').eq(0).attr("opt").split(",");
			$.each(CodecType, function (i, CodecTypeValue) {
				$("<option value='" + CodecTypeValue + "'>" + CodecTypeValue + "</option>").appendTo("#videoCodecType");
			});
			//I帧间隔
			if ($(xmlDoc).find('Video').eq(0).find('GovLength').length != 0) {
				try {
					g_iMinIntervalFrameI = parseInt($(xmlDoc).find('Video').eq(0).find('GovLength').eq(0).attr("min"), 10);
				} catch (e) {
					g_iMinIntervalFrameI = 1;
				}
				try {
					g_iMaxIntervalFrameI = parseInt($(xmlDoc).find('Video').eq(0).find('GovLength').eq(0).attr("max"), 10);
				} catch (e) {
					g_iMaxIntervalFrameI = 400;
				}
			}

			//编码复杂度
			if ($(xmlDoc).find('Video').eq(0).find('H264Profile').length > 0) {
				g_IsSupportCodecCom = true;
				var H264Profile = $(xmlDoc).find('Video').eq(0).find('H264Profile').eq(0).attr("opt").split(",");
				var _aValueSet = ["Baseline", "Main", "High"];
				var _aNameSet = ["optionQuality1", "optionQuality2", "optionQuality3"];
				$('#selectCodecComplexity').empty();
				for (i = 0; i < H264Profile.length; i++) {
					var _iPos = $.inArray(H264Profile[i], _aValueSet);
					$("<option name='" + _aNameSet[_iPos] + "' value='" + H264Profile[i] + "'>" + getNodeValue(_aNameSet[_iPos]) + "</option>").appendTo("#selectCodecComplexity");
				}
			} else {
				g_IsSupportCodecCom = false;
			}
			//动态能力
			getVideoDynamicCap();
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:        GetVideoInfo
 Description:    获取视频信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetVideoInfo() {
	g_szVideoInfoXml = "";
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1" + $('#StreamTypeIn').val(),
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			g_szVideoInfoXml = xhr.responseText;

			if ($(xmlDoc).find('Audio').length > 0) {
				var AudioEnabled = $(xmlDoc).find('Audio').eq(0).find('enabled').eq(0).text();
				if (AudioEnabled == 'true') {
					$("#StreamType").val('1');
				} else {
					$("#StreamType").val('0');
				}
			} else {
				$("#StreamType").val('0');
			}
			var videoBitRate = $(xmlDoc).find('videoQualityControlType').eq(0).text();
			var ivideoResolutionWidth = $(xmlDoc).find('videoResolutionWidth').eq(0).text();
			var ivideoResolutionHeight = $(xmlDoc).find('videoResolutionHeight').eq(0).text();
			if ((ivideoResolutionWidth == "1920" && ivideoResolutionHeight == "1080") || (ivideoResolutionWidth == "1280" && ivideoResolutionHeight == "720")) {
				if ($(xmlDoc).find('videoScanType').length > 0) {
					if ($(xmlDoc).find('videoScanType').eq(0).text() == 'progressive') {
						m_iResolution = ivideoResolutionWidth + "*" + ivideoResolutionHeight + "P";
					} else {
						m_iResolution = ivideoResolutionWidth + "*" + ivideoResolutionHeight + "I";
					}
				} else {
					m_iResolution = ivideoResolutionWidth + "*" + ivideoResolutionHeight;
				}
			} else {
				m_iResolution = ivideoResolutionWidth + "*" + ivideoResolutionHeight;
			}
			$("#videoCodecType").val($(xmlDoc).find('videoCodecType').eq(0).text());
			if ("01" == $('#StreamTypeIn').val()) {
				ia(Video).m_szMainStreamVideoCodecType = $("#videoCodecType").val();
			}

			if (videoBitRate.toLowerCase() == "cbr") {
				$("#fixedQuality").val($(xmlDoc).find('fixedQuality').eq(0).text());
				var BitRate = parseInt($(xmlDoc).find('constantBitRate').eq(0).text(), 10);
				$("#constantBitRate").val(BitRate);
			} else {
				$("#fixedQuality").val($(xmlDoc).find('fixedQuality').eq(0).text());//图像质量
				var BitRate = parseInt($(xmlDoc).find('vbrUpperCap').eq(0).text(), 10);
				$("#constantBitRate").val(BitRate);
			}

			setTimeout(function () {
				$("#videoResolution").val(m_iResolution).change();//分辨率
				$("#maxFrameRate").val($(xmlDoc).find('maxFrameRate').eq(0).text());
				$("#videoQualityControlType").val($(xmlDoc).find('videoQualityControlType').eq(0).text().toLowerCase()); //位率类型
				ChangeBirateType();
			}, 1);

			//I帧间隔
			if ($(xmlDoc).find('Video').eq(0).find('GovLength').length > 0) {
				$("#IntervalFrameI_tr").show();
				$("#IntervalFrameI").val($(xmlDoc).find('Video').eq(0).find('GovLength').eq(0).text());
			}
			//编码复杂度
			if ($(xmlDoc).find('Video').eq(0).find('H264Profile').length > 0) {
				if ($('#videoCodecType').val() == 'H.264') {
					$("#CodecComplexity_tr").show();
					$("#selectCodecComplexity").val($(xmlDoc).find('Video').eq(0).find('H264Profile').eq(0).text());
				} else {
					$("#CodecComplexity_tr").hide();
				}
			} else {
				$("#CodecComplexity_tr").hide();
			}
			//SVC
			if ($(xmlDoc).find('Video').eq(0).find('SVC').length > 0) {
				$("#divSVC").data("supportShow", true);
				if ($('#videoCodecType').val() == 'H.264') {
					$("#divSVC").show();
					$("#selSVC").val($(xmlDoc).find('Video').eq(0).find('SVC').eq(0).find("enabled").eq(0).text());
				} else {
					$("#divSVC").hide();
				}
			} else {
				$("#divSVC").hide().removeData("supportShow");
			}
			//码流平滑
			if (g_oSmoothSlider != null) {
				g_oSmoothSlider.wsetValue(parseInt($(xmlDoc).find('Video').eq(0).find("smoothing").eq(0).text(), 10));
			}
			pr(Video).initCSS();
		},
		error:function (xhr, textStatus, errorThrown) {
			alert(m_szError400);
		}
	});
}
/*************************************************
 Function:        CreateVideoInfoDoc
 Description:    创建视频信息xml
 Input:            iNo:通道号
 Output:            无
 return:            无
 *************************************************/
function CreateVideoInfoDoc() {
	if (g_szVideoInfoXml == "") {
		return null;
	}
	var xmlDoc = parseXmlFromStr(g_szVideoInfoXml);

	var oMulticast = $(xmlDoc).find("Multicast");
	if (oMulticast.length > 0) {
		oMulticast.eq(0).remove();
	}

	var oVideo = $(xmlDoc).find("Video").eq(0);
	oVideo.find("videoCodecType").eq(0).text($('#videoCodecType').val());
	if ($('#CodecComplexity_tr').css('display') != 'none') {
		var H264Profile = oVideo.find("H264Profile");
		if (H264Profile.length > 0) {
			H264Profile.eq(0).text($('#selectCodecComplexity').val());
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><H264Profile>' + $('#selectCodecComplexity').val() + '</H264Profile></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}
	} else {
		oVideo.find("H264Profile").remove();
	}

	var oVideoScanType = oVideo.find("videoScanType");
	var videoResolution = ($('#videoResolution').val()).split("*");
	if ($('#videoResolution').val() == '1920*1080P' || $('#videoResolution').val() == '1920*1080I' || $('#videoResolution').val() == '1280*720P' || $('#videoResolution').val() == '1280*720I') {
		if ($('#videoResolution').val().substring($('#videoResolution').val().length - 1) == 'P') {
			if (oVideoScanType.length > 0) {
				oVideoScanType.eq(0).text("progressive");
			} else {
				oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><videoScanType>progressive</videoScanType></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
			}
		} else if ($('#videoResolution').val().substring($('#videoResolution').val().length - 1) == 'I') {
			if (oVideoScanType.length > 0) {
				oVideoScanType.eq(0).text("interlaced");
			} else {
				oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><videoScanType>interlaced</videoScanType></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
			}
		} else {
			oVideo.find("videoScanType").eq(0).remove();
		}
	} else {
		oVideo.find("videoScanType").eq(0).remove();
	}
	oVideo.find("videoResolutionWidth").eq(0).text(videoResolution[0]);

	var szVideoResolutionHeight;
	if ($('#videoResolution').val() == '1920*1080P' || $('#videoResolution').val() == '1920*1080I' || $('#videoResolution').val() == '1280*720P' || $('#videoResolution').val() == '1280*720I') {
		if ($('#videoResolution').val().substring($('#videoResolution').val().length - 1) == 'P' || $('#videoResolution').val().substring($('#videoResolution').val().length - 1) == 'I') {
			szVideoResolutionHeight = videoResolution[1].substring(0, videoResolution[1].length - 1);
		} else {
			szVideoResolutionHeight = videoResolution[1];
		}
	} else {
		szVideoResolutionHeight = videoResolution[1];
	}
	oVideo.find("videoResolutionHeight").eq(0).text(szVideoResolutionHeight);

	oVideo.find("videoQualityControlType").eq(0).text($('#videoQualityControlType').val());

	var BitRate = $('#constantBitRate').val();

	if ($('#videoQualityControlType').val() == 'cbr') {
		var oConstantBitRate = oVideo.find("constantBitRate");
		if (oConstantBitRate.length > 0) {
			oConstantBitRate.eq(0).text(BitRate);
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><constantBitRate>' + BitRate + '</constantBitRate></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}
	} else {
		oVideo.find("constantBitRate").eq(0).remove();

		var oFixedQuality = oVideo.find("fixedQuality");
		if (oFixedQuality.length > 0) {
			oFixedQuality.eq(0).text($('#fixedQuality').val());
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><fixedQuality>' + $('#fixedQuality').val() + '</fixedQuality></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}

		var oVbrUpperCap = oVideo.find("vbrUpperCap");
		if (oVbrUpperCap.length > 0) {
			oVbrUpperCap.eq(0).text(BitRate);
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><vbrUpperCap>' + BitRate + '</vbrUpperCap></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}

		var oVbrLowerCap = oVideo.find("vbrLowerCap");
		if (oVbrLowerCap.length > 0) {
			oVbrLowerCap.eq(0).text('32');
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><vbrLowerCap>32</vbrLowerCap></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}
	}

	oVideo.find("maxFrameRate").eq(0).text($('#maxFrameRate').val());
	if ($('#IntervalFrameI_tr').css("display") != 'none') {
		var oKeyFrameInterval = oVideo.find("keyFrameInterval");
		if (oKeyFrameInterval.length > 0) {
			oKeyFrameInterval.eq(0).remove();
		}
		var oGovLength = oVideo.find("GovLength");
		if (oGovLength.length > 0) {
			oGovLength.eq(0).text($('#IntervalFrameI').val());
		} else {
			oVideo.append($(parseXmlFromStr('<?xml version="1.0" encoding="UTF-8"?><StreamingChannel><GovLength>' + $('#IntervalFrameI').val() + '</GovLength></StreamingChannel>')).find("StreamingChannel").eq(0).clone().children());
		}
	}
	if (document.getElementById('StreamType').options.length == 2) {
		if ($("#StreamType").val() == '1') {
			$(xmlDoc).find("Audio").eq(0).find("enabled").eq(0).text("true");
		} else {
			$(xmlDoc).find("Audio").eq(0).find("enabled").eq(0).text("false");
		}
	}
	if ($("#divSVC").css("display") != 'none') {
		$(xmlDoc).find('Video').eq(0).find('SVC').eq(0).find("enabled").eq(0).text($("#selSVC").val());
	}
	if ($("#divSmooth").css("display") != 'none') {
		$(xmlDoc).find('Video').eq(0).find('smoothing').eq(0).text(g_oSmoothSlider.getValue());
	} else {
		$(xmlDoc).find('Video').eq(0).find('smoothing').eq(0).remove();
	}
	return xmlDoc;
}
/*************************************************
 Function:        SetVideoInfo
 Description:    设置视频信息
 Input:            iNo:通道号
 Output:            无
 return:            无
 *************************************************/
function SetVideoInfo() {
	if ($('#IntervalFrameI_tr').css("display") != 'none') {
		if (!CheackServerIDIntNum($("#IntervalFrameI").val(), 'IntervalFrameItips', 'laIntervalFrameI', g_iMinIntervalFrameI, g_iMaxIntervalFrameI)) {
			return;
		}
	}
	if (!CheackServerIDIntNum($('#constantBitRate').val(), 'MaxBitRatetips', 'jsCustonBitRate', g_iMinRate, g_iMaxRate)) {
		return;
	}
	var xmlDoc = CreateVideoInfoDoc();
	$.ajax({
		type:"PUT",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1" + $('#StreamTypeIn').val(),
		processData:false,
		data:xmlDoc,
		success:function () {
			if ("01" == $('#StreamTypeIn').val()) {
				ia(Video).m_szMainStreamVideoCodecType = $("#videoCodecType").val();
			}
			if ("H.264" == $('#videoCodecType').val()) {
				$.ajax({
					type:"GET",
					url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1" + $('#StreamTypeIn').val() + "/capabilities",
					async:false,
					beforeSend:function (xhr) {
						xhr.setRequestHeader("If-Modified-Since", "0");
						xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
					},
					success:function (xmlDoc, textStatus, xhr) {
						//编码复杂度
						if ($(xmlDoc).find('Video').eq(0).find('H264Profile').length > 0) {
							$("#CodecComplexity_tr").show();
							g_IsSupportCodecCom = true;
							var H264Profile = $(xmlDoc).find('Video').eq(0).find('H264Profile').eq(0).attr("opt").split(",");
							var _aValueSet = ["Baseline", "Main", "High"];
							var _aNameSet = ["optionQuality1", "optionQuality2", "optionQuality3"];
							$('#selectCodecComplexity').empty();
							for (i = 0; i < H264Profile.length; i++) {
								var _iPos = $.inArray(H264Profile[i], _aValueSet);
								$("<option name='" + _aNameSet[_iPos] + "' value='" + H264Profile[i] + "'>" + getNodeValue(_aNameSet[_iPos]) + "</option>").appendTo("#selectCodecComplexity");
							}
							$("#selectCodecComplexity").val($(xmlDoc).find('Video').eq(0).find('H264Profile').eq(0).text());
						} else {
							$("#CodecComplexity_tr").hide();
							g_IsSupportCodecCom = false;
						}
						//SVC
						if ($(xmlDoc).find('Video').eq(0).find('SVC').length > 0) {
							$("#divSVC").show().data("supportShow", true);
						} else {
							$("#divSVC").hide().removeData("supportShow");
						}
					}
				});
			}
		},
		complete:function (xhr, textStatus) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        ChangeBirateType
 Description:    切换位率类型
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function ChangeBirateType() {
	//定码率
	if ($("#videoQualityControlType").val() == "cbr") {
		$("#fixedQuality").prop("disabled", true);    //图像质量选项无效
		if (g_bSmoothSupConstBiteRate) {
			if ($('#videoCodecType').val() == 'H.264') {
				$("#divSmooth").show();
			} else {
				$("#divSmooth").hide();
			}
		} else {
			$("#divSmooth").hide();
		}
	} else {
		$("#fixedQuality").prop("disabled", false);
		if (g_bSmoothSupVariBiteRate) {
			if ($('#videoCodecType').val() == 'H.264') {
				$("#divSmooth").show();
			} else {
				$("#divSmooth").hide();
			}
		} else {
			$("#divSmooth").hide();
		}
	}
}
/*************************************************
 Function:        jump_VideoStream
 Description:    根据码流类型获取当前通道相关显示信息
 Input:            iSet: select项的通道号
 Output:            无
 return:            无
 *************************************************/
function jump_VideoStream(iSet) {
	document.getElementById("videoResolution").disabled = 0;
	document.getElementById("fixedQuality").disabled = 0;
	document.getElementById("videoQualityControlType").disabled = 0;
	document.getElementById("constantBitRate").disabled = 0;
	document.getElementById("maxFrameRate").disabled = 0;

	GetVideoAbility();              //更新能力集
	GetVideoInfo();  				//获取相关信息
}
/*************************************************
 Function:        initVideoSetting
 Description:    初始化视频配置页面
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function initVideoSetting() {
	if (window.parent.g_bIsSupportThreeStream) {
		if ($("#StreamTypeIn").children("option").length === 2) {
			$("#StreamTypeIn").append("<option value='03' name='StreamTypeInOpt4'>" + getNodeValue('StreamTypeInOpt4') + "</option>");
		}
	}
	GetVideoAbility();
	GetVideoInfo();
	autoResizeIframe();
}
/*************************************************
 Function:        initAudio
 Description:    初始化音频配置页面
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function initAudio() {
	GetAudioAbility();
	/*GetAudioInfo();*/
	autoResizeIframe();
}
/*************************************************
 Function:       getAudioDynamicCap
 Description:    获取音频动态能力
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function getAudioDynamicCap() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Streaming/channels/1/dynamicCap",
		async:false,
		timeout:15000,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			if ($(xmlDoc).find("audioCompressionType").length > 0) {
				$("#selectAudioCompressionType").unbind().change(function () {
					var szVal = $(this).val();
					var _oAudioDscriptorList = $(xmlDoc).find("audioCompressionType");
					var _aAudioTypeList = [];
					_oAudioDscriptorList.each(function (i) {
						_aAudioTypeList.push($(this).text());
					});
					var _iPos = $.inArray(szVal, _aAudioTypeList);
					if (-1 != _iPos) {
						$("#divBitRate").show();
						var _szOldValue = $("#selBitRate").val();
						$("#selBitRate").empty();
						var _aBitRateOpts = _oAudioDscriptorList.eq(_iPos).attr("SupportedAudioBitRate").split(",");
						for (var i = 0; i < _aBitRateOpts.length; i++) {
							$("<option value='"+_aBitRateOpts[i]+"'>"+_aBitRateOpts[i]+"kbps</option>").appendTo("#selBitRate");
						}
						$("#selBitRate").val(_szOldValue);
					} else {
						$("#divBitRate").hide();
					}
					//
					$("#divAudio").children("div:visible").each(function (i) {
						if (i%2 == 0) {
							$(this).attr("class", "subparamswhite");
						} else {
							$(this).attr("class", "subparamsgray");
						}
					});
				});
			}
		}
	});
}
/*************************************************
 Function:        GetAudioAbility
 Description:    获取音频能力集
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetAudioAbility() {
	$.ajax({
			type:"GET",
			url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/TwoWayAudio/channels/1/capabilities",
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				if ($(xmlDoc).find('audioCompressionType').length > 0) {
					$("#divAudioCompressionType").show();
					$("#selectAudioCompressionType").empty();
					var oAudioCompressionType = $(xmlDoc).find('audioCompressionType').eq(0).attr("opt").split(",");
					for (i = 0; i < oAudioCompressionType.length; i++) {
						$("<option value='" + oAudioCompressionType[i] + "'>" + oAudioCompressionType[i] + "</option>").appendTo("#selectAudioCompressionType");
					}
				} else {
					$("#divAudioCompressionType").hide();
				}
				if ($(xmlDoc).find('audioInputType').length > 0) {
					$("#divAudioInputType").show();
					$("#selectAudioInputType").empty();
					var oAudioInputType = $(xmlDoc).find('audioInputType').eq(0).attr("opt").split(",");
					for (i = 0; i < oAudioInputType.length; i++) {
						$("<option value='" + oAudioInputType[i] + "'>" + oAudioInputType[i] + "</option>").appendTo("#selectAudioInputType");
					}
				} else {
					$("#divAudioInputType").hide();
				}
				if ($(xmlDoc).find('speakerVolume').length > 0) {
					$("#divAudioVolume").show();
					if ($("#dvAudioVolume").html() == "" || g_oSliderAudioSlider === null) {
						g_oSliderAudioSlider = new neverModules.modules.slider({
							targetId:"dvAudioVolume",
							sliderCss:"imageslider1",
							barCss:"imageBar2",
							boxCss:"boxBar1",
							bBox:true,
							min:0,
							max:100,
							hints:""
						});
						g_oSliderAudioSlider.create();
					}
				}
				if ($(xmlDoc).find('microphoneVolume').length > 0) {
					$("#divAudioOutVolume").show();
					if ($("#dvAudioOutVolume").html() == "" || g_oSliderAudioOutSlider === null) {
						g_oSliderAudioOutSlider = new neverModules.modules.slider({
							targetId:"dvAudioOutVolume",
							sliderCss:"imageslider1",
							barCss:"imageBar2",
							boxCss:"boxBar1",
							bBox:true,
							min:0,
							max:100,
							hints:""
						});
						g_oSliderAudioOutSlider.create();
					}
				}
				if ($(xmlDoc).find('noisereduce').length > 0) {
					$("#divNoiseReduce").show();
				} else {
					$("#divNoiseReduce").hide();
				}
				
				$("#divAudio").children("div:visible").each(function (i) {
					if (i%2 == 0) {
						$(this).attr("class", "subparamswhite");
					} else {
						$(this).attr("class", "subparamsgray");
					}
				});
				GetAudioInfo();
			}
		});
}
/*************************************************
 Function:        GetAudioAbility
 Description:    获取音频信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetAudioInfo() {
	$.ajax({
			type:"GET",
			url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/TwoWayAudio/channels/1",
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				getAudioDynamicCap();
				if ($(xmlDoc).find('audioCompressionType').length > 0) {
					$("#selectAudioCompressionType").val($(xmlDoc).find('audioCompressionType').eq(0).text()).change();
				}
				if ($(xmlDoc).find('audioInputType').length > 0) {
					$("#selectAudioInputType").val($(xmlDoc).find('audioInputType').eq(0).text());
				}
				if ($(xmlDoc).find('speakerVolume').length > 0) {
					g_oSliderAudioSlider.wsetValue(parseInt($(xmlDoc).find('speakerVolume').eq(0).text(), 10));
				}
				if ($(xmlDoc).find('microphoneVolume').length > 0) {
					g_oSliderAudioOutSlider.wsetValue(parseInt($(xmlDoc).find('microphoneVolume').eq(0).text(), 10));
				}
				if ($(xmlDoc).find('noisereduce').length > 0) {
					$("#selEnableNoiseFilter").val($(xmlDoc).find('noisereduce').eq(0).text());
				}
				if ($(xmlDoc).find('audioBitRate').length > 0) {
					$("#selBitRate").val($(xmlDoc).find('audioBitRate').eq(0).text());
				}
			}
		});
}
/*************************************************
 Function:        setAudioInfo
 Description:    音频设置
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function setAudioInfo() {
	var xmlDoc = null;
	var szXml = "";
	szXml = "<?xml version='1.0' encoding='UTF-8'?>";
	szXml += "<TwoWayAudioChannel>";
	szXml += "<id>1</id>";
	szXml += "<enabled>true</enabled>";
	if ($("#divAudioCompressionType").css("display") != "none") {
		szXml += "<audioCompressionType>" + $("#selectAudioCompressionType").val() + "</audioCompressionType>";
	}
	if ($("#divAudioInputType").css("display") != "none") {
		szXml += "<audioInputType>" + $("#selectAudioInputType").val() + "</audioInputType>";
	}
	if ($("#divAudioVolume").css("display") != "none") {
		szXml += "<speakerVolume>" + g_oSliderAudioSlider.getValue() + "</speakerVolume>";
	}
	if ($("#divAudioOutVolume").css("display") != "none") {
		szXml += "<microphoneVolume>" + g_oSliderAudioOutSlider.getValue() + "</microphoneVolume>";
	}
	if ($("#divNoiseReduce").css("display") != "none") {
		szXml += "<noisereduce>" + $("#selEnableNoiseFilter").val() + "</noisereduce>";
	}
	if ($("#divBitRate").css("display") != "none") {
		szXml += "<audioBitRate>" + $("#selBitRate").val() + "</audioBitRate>";
	}
	szXml += "</TwoWayAudioChannel>";
	xmlDoc = parseXmlFromStr(szXml);
	$.ajax({
			type:"PUT",
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/TwoWayAudio/channels/1",
			processData:false,
			data:xmlDoc,
			complete:function (xhr, textStatus) {
				SaveState(xhr);
			}
		});
}
/*************************************************
 Function:        initCSS
 Description:    初始化样式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.initCSS = function () {
	sliderPtzSpd = new neverModules.modules.slider({
		targetId:"ptzSlider",
		sliderCss:"speedSlider",
		barCss:"speedBar",
		min:1,
		max:7,
		hints:""
	});
	sliderPtzSpd.create();

	sliderPtzSpd.onchange = function () {
		var spd = sliderPtzSpd.getValue();
		if (spd < 7) {
			m_iPtzSpeed = spd * 15;
		} else {
			m_iPtzSpeed = 100;
		}
		g_transStack.push(function () {
			sliderPtzSpd.setTitle(getNodeValue('ptzSpeed') + ':' + spd);
		}, true);  //云台活动条提示
	};
	//云台添加hover事件
	$(".ptzDir").find("span").each(function () {
		$(this).hover(function () {
				$(this).addClass("sel");
			}, function () {
				$(this).removeClass("sel");
			});
	});
	//自动扫描点击事件
	$("#auto").unbind().hover(function () {
			if (!m_bPTZAuto) {
				$(this).addClass("sel");
			}
		}, function () {
			if (!m_bPTZAuto) {
				$(this).removeClass("sel");
			}
		});

	$(".ptzBtnMid").find("span").each(function () {
		$(this).hover(function () {
				$(this).addClass("sel");
			}, function () {
				$(this).removeClass("sel");
			});
	});

	$(".ptzAidBg").find("span").each(function () {
		$(this).hover(function () {
				$(this).addClass("sel");
			}, function () {
				$(this).removeClass("sel");
			});
	});
	//预置点列表
	InitPreset();
}
/*************************************************
 Function:        initROI
 Description:    初始化ROI配置页面
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.initROI = function () {
	if (window.parent.g_bIsSupportThreeStream) {
		if ($("#selStreamType").children("option").length === 2) {
			$("#selStreamType").append("<option value='03' name='StreamTypeInOpt4' disabled>" + getNodeValue('StreamTypeInOpt4') + "</option>");
		}
	}
	if (window.parent.g_szDeviceType == "IPDome") {
		$("#ptzControl").show();
		sliderPtzSpd.wsetValue(4);
	} else {
		$("#ptzControl").hide();
	}

	HWP.SetDrawStatus(false);
	this.getROICap();
	/*GetAudioAbility();
	 GetAudioInfo();*/
}
/*************************************************
 Function:        getROICap
 Description:    获取ROI能力集
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.getROICap = function () {
	if (!$("#selStreamType").val()) {
		$("#selStreamType").val("01");
	}
	var that = this;
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/ROI/channels/1" + $("#selStreamType").val() + "/capabilities",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			that.m_iNorScreenWidth = parseInt($(xmlDoc).find("normalizedScreenWidth").eq(0).text(), 10);
			that.m_iNorScreenHeight = parseInt($(xmlDoc).find("normalizedScreenHeight").eq(0).text(), 10);
			/*var szXml = "<?xml version='1.0' encoding='utf-8' ?><DetectionRegionInfo><videoFormat>"+m_iVideoOutNP+"</videoFormat><RegionType>roi</RegionType><ROI><HorizontalResolution>"+that.m_iNorScreenWidth+"</HorizontalResolution><VerticalResolution>"+that.m_iNorScreenHeight+"</VerticalResolution></ROI><DisplayMode>transparent</DisplayMode><MaxRegionNum>1</MaxRegionNum></DetectionRegionInfo>";
			 HWP.SetRegionInfo(szXml);
			 HWP.SetDrawStatus(true);*/
			//固定区域提升等级范围
			var iMinFixedImageLevel = parseInt($(xmlDoc).find("ROIRegionList").eq(0).find("qualityLevelOfROI").attr("min"), 10);
			var iMaxFixedImageLevel = parseInt($(xmlDoc).find("ROIRegionList").eq(0).find("qualityLevelOfROI").attr("max"), 10);
			$("#selFixedImageQuaLevel").empty();
			$("#selDynImageQuaLevel").empty();
			for (var i = iMinFixedImageLevel; i <= iMaxFixedImageLevel; i++) {
				$("<option value='" + i + "'>" + i + "</option>").appendTo("#selFixedImageQuaLevel");
				$("<option value='" + i + "'>" + i + "</option>").appendTo("#selDynImageQuaLevel");
			}
			/*//动态跟踪提升等级范围
			 var iMinDynImageLevel = parseInt($(xmlDoc).find("FaceTrace").eq(0).find("qualityLevelOfROI").attr("min"), 10);
			 var iMaxDynImageLevel = parseInt($(xmlDoc).find("FaceTrace").eq(0).find("qualityLevelOfROI").attr("max"), 10);
			 $("#selDynImageQuaLevel").empty();
			 for(var i = iMinDynImageLevel; i <= iMaxDynImageLevel; i++) {
			 $("<option value='" + i +"'>"+i+"</option>").appendTo("#selDynImageQuaLevel");
			 }*/
			that.getROIInfo();
		}
	});
}
/*************************************************
 Function:        getROIInfo
 Description:    获取ROI配置信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.getROIInfo = function () {
	var that = this;
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/ROI/channels",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			that.m_oXml = xmlDoc;
			$("#selStreamType").find("option").prop("disabled", true);
			var oROIList = $(xmlDoc).find("ROI");
			for (var i = 0; i < oROIList.length; i++) {
				var iId = parseInt(oROIList.eq(i).find("id").eq(0).text(), 10);
				switch (iId) {
					case 101:
						$("#selStreamType").find("option").eq(0).prop("disabled", false);
						break;
					case 102:
						$("#selStreamType").find("option").eq(1).prop("disabled", false);
						break;
					case 103:
						$("#selStreamType").find("option").eq(2).prop("disabled", false);
						break;
				}
			}
			if ($("#selStreamType").find("option:disabled").length === $("#selStreamType").find("option").length) {
				$("#SaveConfigBtn").hide();
				$("#selStreamType").get(0).selectedIndex = -1;
			} else {
				$("#selStreamType").find("option:enabled").eq(0).attr("selected", "selected");
				that.changeStreamType();
			}
		}
	});
}
/*************************************************
 Function:        changeStreamType
 Description:    改变码流类型
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.changeStreamType = function () {
	var that = this;
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/ROI/channels/1" + $("#selStreamType").val(),
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//ROI个数根据能力获取
			var iSize = parseInt($(xmlDoc).find("ROIRegionList").eq(0).attr("size"), 10);
			if (!isNaN(iSize)) {
				$("#selFixedROINum").empty();
				for (var i = 0; i < iSize; i++) {
					$("<option value='" + (i + 1) + "'>" + (i + 1) + "</option>").appendTo("#selFixedROINum");
				}
			}
			$("#divDynamicROI").removeData("dynamicType");
			//人脸跟踪
			if ($(xmlDoc).find("FaceTrace").length > 0) {
				$("#divDynamicROI").show().data("dynamicType", "FaceTrace");
				$("#chEnableDynTrackROI").prop("checked", $(xmlDoc).find("FaceTrace").eq(0).find("enabled").eq(0).text() == "true" ? true : false);
				$("#selDynImageQuaLevel").val($(xmlDoc).find("FaceTrace").eq(0).find("qualityLevelOfROI").eq(0).text());
			} else {
				//物体跟踪
				if ($(xmlDoc).find("ObjectTrace").length > 0) {
					$("#divDynamicROI").show().data("dynamicType", "ObjectTrace");
					$("#chEnableDynTrackROI").prop("checked", $(xmlDoc).find("ObjectTrace").eq(0).find("enabled").eq(0).text() == "true" ? true : false);
					$("#selDynImageQuaLevel").val($(xmlDoc).find("ObjectTrace").eq(0).find("qualityLevelOfROI").eq(0).text());
				} else {
					$("#divDynamicROI").hide();
				}
			}

			that.changeFixedROINum();
		},
		error:function () {
			$("#divDynamicROI").hide();
		},
		complete:function() {
			autoResizeIframe();
		}
	});
}
/*************************************************
 Function:        changeFixedROINum
 Description:    改变固定区域编号
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.changeFixedROINum = function () {
	var that = this;
	$.ajax({
		type:"GET",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/ROI/channels/1" + $("#selStreamType").val() + "/regions/" + $("#selFixedROINum").val(),
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			//固定区域
			$("#chEnableFixedROI").prop("checked", $(xmlDoc).find("enabled").eq(0).text() == "true" ? true : false);
			$("#selFixedImageQuaLevel").val($(xmlDoc).find("qualityLevelOfROI").eq(0).text());
			$("#txtRoiName").val($(xmlDoc).find("name").eq(0).text());
			var oRegion = $(xmlDoc).find("RegionCoordinatesList").eq(0).find("RegionCoordinates");
			if (oRegion.length > 0) {
				var szXml = "<?xml version='1.0' encoding='utf-8' ?><DetectionRegionInfo><videoFormat>" + m_iVideoOutNP + "</videoFormat><RegionType>roi</RegionType><ROI><HorizontalResolution>" + that.m_iNorScreenWidth + "</HorizontalResolution><VerticalResolution>" + that.m_iNorScreenHeight + "</VerticalResolution></ROI><DisplayMode>transparent</DisplayMode><MaxRegionNum>1</MaxRegionNum><DetectionRegionList><DetectionRegion><RegionCoordinatesList>";
				szXml += "<RegionCoordinates><positionX>" + oRegion.find("positionX").eq(0).text() + "</positionX><positionY>" + (oRegion.find("positionY").eq(0).text()) + "</positionY></RegionCoordinates>";
				szXml += "<RegionCoordinates><positionX>" + oRegion.find("positionX").eq(1).text() + "</positionX><positionY>" + (oRegion.find("positionY").eq(1).text()) + "</positionY></RegionCoordinates>";
				szXml += "<RegionCoordinates><positionX>" + oRegion.find("positionX").eq(2).text() + "</positionX><positionY>" + (oRegion.find("positionY").eq(2).text()) + "</positionY></RegionCoordinates>";
				szXml += "<RegionCoordinates><positionX>" + oRegion.find("positionX").eq(3).text() + "</positionX><positionY>" + (oRegion.find("positionY").eq(3).text()) + "</positionY></RegionCoordinates>";
				szXml += "</RegionCoordinatesList></DetectionRegion></DetectionRegionList></DetectionRegionInfo>";
			} else {
				var szXml = "<?xml version='1.0' encoding='utf-8' ?><DetectionRegionInfo><videoFormat>" + m_iVideoOutNP + "</videoFormat><RegionType>roi</RegionType><ROI><HorizontalResolution>" + that.m_iNorScreenWidth + "</HorizontalResolution><VerticalResolution>" + that.m_iNorScreenHeight + "</VerticalResolution></ROI><DisplayMode>transparent</DisplayMode><MaxRegionNum>1</MaxRegionNum></DetectionRegionInfo>";
			}
			HWP.SetRegionInfo(szXml);
			//HWP.SetDrawStatus(true);
		},
		error:function () {

		}
	});
	/*if(this.m_oXml != null) {
	 var oSelROIRegion = null;
	 var oFaceTrace = null;
	 var oRoiList = $(this.m_oXml).find("ROI");
	 for(var i = 0; i < oRoiList.length; i++) {
	 if(oRoiList.eq(i).find("id").eq(0).text() == ("1"+$("#selStreamType").val())) {
	 oSelROIRegion = oRoiList.eq(i).find("ROIRegion").eq(parseInt($("#selFixedROINum").val(), 10)-1);
	 oFaceTrace = oRoiList.eq(i).find("FaceTrace").eq(0);
	 break;
	 }
	 }

	 }*/
}
/*************************************************
 Function:        setROIInfo
 Description:    设置ROI配置信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
Roi.prototype.setROIInfo = function () {
	if (!CheackStringLenth($("#txtRoiName").val(), "spRoiNameTips", "laROIName", 32)) {
		return;
	}
	var that = this;
	var szXml = "<?xml version='1.0' encoding='utf-8' ?><ROI><id>1" + $("#selStreamType").val() + "</id><enabled>true</enabled>";
	szXml += "<ROIRegionList><ROIRegion><id>" + $("#selFixedROINum").val() + "</id><enabled>" + $("#chEnableFixedROI").prop("checked").toString() + "</enabled><name>" + $("#txtRoiName").val() + "</name><qualityLevelOfROI>" + $("#selFixedImageQuaLevel").val() + "</qualityLevelOfROI><RegionCoordinatesList>";
	var szAreaXml = HWP.GetRegionInfo();
	var oAreaXml = parseXmlFromStr(szAreaXml);
	if ($(oAreaXml).find("RegionCoordinatesList").length > 0) {
		szXml += "<RegionCoordinates><positionX>" + $(oAreaXml).find("positionX").eq(0).text() + "</positionX><positionY>" + $(oAreaXml).find("positionY").eq(0).text() + "</positionY></RegionCoordinates>";
		szXml += "<RegionCoordinates><positionX>" + $(oAreaXml).find("positionX").eq(3).text() + "</positionX><positionY>" + $(oAreaXml).find("positionY").eq(3).text() + "</positionY></RegionCoordinates>";
		szXml += "<RegionCoordinates><positionX>" + $(oAreaXml).find("positionX").eq(2).text() + "</positionX><positionY>" + $(oAreaXml).find("positionY").eq(2).text() + "</positionY></RegionCoordinates>";
		szXml += "<RegionCoordinates><positionX>" + $(oAreaXml).find("positionX").eq(1).text() + "</positionX><positionY>" + $(oAreaXml).find("positionY").eq(1).text() + "</positionY></RegionCoordinates>";
	}
	szXml += "</RegionCoordinatesList></ROIRegion></ROIRegionList>";
	if ($("#divDynamicROI").css("display") != "none" && $("#divDynamicROI").data("dynamicType") != undefined) {
		szXml += "<" + $("#divDynamicROI").data("dynamicType") + "><enabled>" + $("#chEnableDynTrackROI").prop("checked").toString() + "</enabled><qualityLevelOfROI>" + $("#selDynImageQuaLevel").val() + "</qualityLevelOfROI></" + $("#divDynamicROI").data("dynamicType") + ">";
	}
	szXml += "</ROI>";
	var xmlDoc = parseXmlFromStr(szXml);
	$.ajax({
		type:"PUT",
		url:m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/ROI/channels/1" + $("#selStreamType").val(),
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		processData:false,
		data:xmlDoc,
		complete:function (xhr, textStatus) {
			SaveState(xhr);
			/*if(xhr.status == 200) {
			 that.getROIInfo();
			 }*/
		}
	});
}