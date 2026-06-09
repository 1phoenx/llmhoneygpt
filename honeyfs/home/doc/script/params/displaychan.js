/*************************************************
 Function:        RecordDisplayInit
 Description:    添加通道名称
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function RecordDisplayInit() {
	m_iPicinform = 1;
	var szInfo = getNodeValue('laPlugin');
	if (checkPlugin('1', szInfo, 1, 'osdsetting', 0)) {
		if (!CompareFileVersion()) {
			UpdateTips();
		}
		ia(DeviceInfo).queryChannelInfo(); //用于获取视频制式
		if (!HWP.wnds[0].isPlaying) {
			setTimeout(function () {
				if (HWP.Play() !== 0) {
					alert(getNodeValue("previewfailed"));
				}
			}, 10);
		}
	}
	if (m_iPicinform != null) {
		GetOSDInfo();
	}
}
/*************************************************
 Function:        GetOSDCab
 Description:    获取OSD能力
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetOSDCab() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/overlays/capabilities";
	$.ajax({
		type:"GET",
		url:szURL,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			if ($(xmlDoc).find('fontSize').length > 0) {//字体大小
				$("#OSDFontSize_tr").show();
				$("#OSDFontSize").show();   //兼容IE6
				$("#OSDFontSize").empty();
				var sizeOpt = $(xmlDoc).find("fontSize").attr("opt").split(",");
				for (var i = 0; i < sizeOpt.length; i++) {
					if ("0" == sizeOpt[i]) {
						$("<option value='" + sizeOpt[i] + "' name='windowAuto'>" + getNodeValue("windowAuto") + "</option>").appendTo("#OSDFontSize");
						continue;
					}
					$("<option value='" + sizeOpt[i] + "'>" + sizeOpt[i] + "*" + sizeOpt[i] + "</option>").appendTo("#OSDFontSize");
				}
			}
			//日期格式
			if ($(xmlDoc).find('DateTimeOverlay').eq(0).find("dateStyle[opt]").length > 0) {
				$("#OSDType").empty();
				var aDateTimeType = $(xmlDoc).find('DateTimeOverlay').eq(0).find("dateStyle").eq(0).attr("opt").split(",");
				insertOptions2Select(aDateTimeType, ["YYYY-MM-DD", "MM-DD-YYYY", "DD-MM-YYYY", "CHR-YYYY-MM-DD", "CHR-MM-DD-YYYY", "CHR-DD-MM-YYYY", "CHR-YYYY/MM/DD", "CHR-MM/DD/YYYY", "CHR-DD/MM/YYYY"], ["OSDTypeOpt1", "OSDTypeOpt2", "OSDTypeOpt5", "OSDTypeOpt3", "OSDTypeOpt4", "OSDTypeOpt6", "OSDTypeOpt8", "OSDTypeOpt7", "OSDTypeOpt9"], "OSDType");
				parent.translator.translateElements(ia(OSDSettings).getLxd(), $("#OSDType")[0], "option", "innerText");
			}
			//OSD属性
			if ($(xmlDoc).find('transparent[opt]').length > 0 && $(xmlDoc).find('flashing[opt]').length > 0) {
				$("#OSDAttrib").empty();
				var oTransparent = $(xmlDoc).find('transparent').eq(0).attr("opt").split(",");
				var oFlashing = $(xmlDoc).find('flashing').eq(0).attr("opt").split(",");
				var _OSDOopt = [];
				for (var i = 0; i < oTransparent.length; i++) {
					for (var j = 0; j < oFlashing.length; j++) {
						_OSDOopt.push(oTransparent[i] + "_" + oFlashing[j]);
					}
				}
				insertOptions2Select(_OSDOopt, ["true_true", "true_false", "false_true", "false_false"], ["OSDAttribOpt1", "OSDAttribOpt2", "OSDAttribOpt3", "OSDAttribOpt4"], "OSDAttrib");
				parent.translator.translateElements(ia(OSDSettings).getLxd(), $("#OSDAttrib")[0], "option", "innerText");
			}
		},
		error:function (xhr, textStatus, errorThrown) {

		}
	});
}
/*************************************************
 Function:        GetOSDInfo
 Description:    获取OSD叠加信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetOSDInfo() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/overlays";
	$.ajax({
			type:"GET",
			url:szURL,
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				GetOSDCab();
				m_szOSDXmlStr = xhr.responseText;
				$("#OSDAttrib").val($(xmlDoc).find('transparent').eq(0).text()+"_"+$(xmlDoc).find('flashing').eq(0).text());
				//字体大小
				if ($(xmlDoc).find('fontSize').length > 0) {
					$("#OSDFontSize_tr").show();
					$("#OSDFontSize").val($(xmlDoc).find('fontSize').eq(0).text());
				} else {
					$("#OSDFontSize_tr").css("display", "none");
				}
				if ($(xmlDoc).find('DateTimeOverlay').length > 0) {
					var DatetimeOverlay = $(xmlDoc).find('DateTimeOverlay').eq(0);
					if ("true" == $(DatetimeOverlay).find('enabled').eq(0).text()) {
						$("#IsShowOSD").prop("checked", true);
					} else {
						$("#IsShowOSD").prop("checked", false);
					}

					if ("true" == $(DatetimeOverlay).find('displayWeek').eq(0).text()) {
						$("#IsShowWeek").prop("checked", true);
					} else {
						$("#IsShowWeek").prop("checked", false);
					}

					$("#HourOSDType").val($(DatetimeOverlay).find('timeStyle').eq(0).text());
					$("#OSDType").val($(DatetimeOverlay).find('dateStyle').eq(0).text());
					$("#OSDXPos").val($(DatetimeOverlay).find('positionX').eq(0).text());
					$("#OSDYPos").val($(DatetimeOverlay).find('positionY').eq(0).text());
				}

				if ($(xmlDoc).find('channelNameOverlay').length > 0) {
					var channelNameOverlay = $(xmlDoc).find('channelNameOverlay').eq(0);
					if ("true" == $(channelNameOverlay).find('enabled').eq(0).text()) {
						$("#IsShowChanNme").prop("checked", true);
					} else {
						$("#IsShowChanNme").prop("checked", false);
					}
					$("#ChannelNameXPos").val($(channelNameOverlay).find('positionX').eq(0).text());
					$("#ChannelNameYPos").val($(channelNameOverlay).find('positionY').eq(0).text());
					GetChannelName();
				}

				if ($(xmlDoc).find('frontColorMode').length > 0) {
					$("#divOSDFontColor").show();
					if (!$("#selFontColorType").data("events")) {
						$("#selFontColorType").change(function() {
							if ("customize" === $(this).val()) {
								$(this).attr("class", "imgselectwidth68").parent().next().show();
							} else {
								$(this).attr("class", "imgselectwidth").parent().next().hide();
							}
						});
					}
					var szFontColorType = $(xmlDoc).find('frontColorMode').eq(0).text();
					$("#selFontColorType").val(szFontColorType).change();
					var szFontColor = "#" + $(xmlDoc).find('frontColor').eq(0).text();
					$("#txtFontColor").css("backgroundColor", szFontColor);
				} else {
					$("#divOSDFontColor").hide();
				}
				var strTemp = CreateOSDDateInfo();
				HWP.SetTextOverlay(strTemp);
				EnabledChanNme();
				EnableDate();
			},
			error:function (xhr, textStatus, errorThrown) {
			}
		});
}
/*************************************************
 Function:       SetOSDInfo
 Description:    设置OSD时间信息
 Input:          无
 Output:         无
 return:         无
 *************************************************/
function SetOSDInfo() {
	var _szOverlayInfo = HWP.GetTextOverlay();
	if (_szOverlayInfo != "") {
		var XmlTempDoc = parseXmlFromStr(_szOverlayInfo);
		var _iBaseHeight = parseInt($(XmlTempDoc).find("videoResolutionHeight").eq(0).text(), 10);
		var OSDPositionX = $(XmlTempDoc).find('DateTimeOverlay').eq(0).find('positionX').eq(0).text();
		var OSDPositionY = _iBaseHeight - parseInt($(XmlTempDoc).find('DateTimeOverlay').eq(0).find('positionY').eq(0).text(), 10);
		var ChannelPositionX = $(XmlTempDoc).find('channelNameOverlay').eq(0).find('positionX').eq(0).text();
		var ChannelPositionY = _iBaseHeight - parseInt($(XmlTempDoc).find('channelNameOverlay').eq(0).find('positionY').eq(0).text(), 10);
	} else {
		var OSDPositionX = $("#OSDXPos").val();
		var OSDPositionY = $("#OSDYPos").val();
		var ChannelPositionX = $("#ChannelNameXPos").val();
		var ChannelPositionY = $("#ChannelNameYPos").val();
	}

	var XmlDoc = parseXmlFromStr(m_szOSDXmlStr);

	if ($('#OSDAttrib').val() == null) {
		$(XmlDoc).find('transparent').eq(0).text('true');
		$(XmlDoc).find('flashing').eq(0).text('true');
	} else {
		$(XmlDoc).find('transparent').eq(0).text($('#OSDAttrib').val().split("_")[0]);
		$(XmlDoc).find('flashing').eq(0).text($('#OSDAttrib').val().split("_")[1]);
	}

	if ($(XmlDoc).find('fontSize').length > 0) {
		$(XmlDoc).find('fontSize').eq(0).text($('#OSDFontSize').val());
	}
	if ($(XmlDoc).find('DateTimeOverlay').length > 0) {
		var DatetimeOverlay = $(XmlDoc).find('DateTimeOverlay').eq(0);
		if ($("#IsShowOSD").prop("checked")) {
			$(DatetimeOverlay).find('enabled').eq(0).text("true");
		} else {
			$(DatetimeOverlay).find('enabled').eq(0).text("false");
		}

		if ($("#IsShowWeek").prop("checked")) {
			$(DatetimeOverlay).find('displayWeek').eq(0).text("true");
		} else {
			$(DatetimeOverlay).find('displayWeek').eq(0).text("false");
		}
		$(DatetimeOverlay).find('dateStyle').eq(0).text($('#OSDType').val());
		$(DatetimeOverlay).find('positionX').eq(0).text(OSDPositionX);
		$(DatetimeOverlay).find('positionY').eq(0).text(OSDPositionY);
		$(DatetimeOverlay).find('timeStyle').eq(0).text($('#HourOSDType').val());
	} else {
		var OSD = XmlDoc.documentElement.getElementsByTagName('VideoOverlay')[0];
		var DatetimeOverlay = XmlDoc.createElement("DateTimeOverlay");

		var Element = XmlDoc.createElement("enabled");
		if ($("#IsShowOSD").prop("checked")) {
			text = XmlDoc.createTextNode("true");
		} else {
			text = XmlDoc.createTextNode("false");
		}
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);

		Element = XmlDoc.createElement("positionX");
		var text = XmlDoc.createTextNode(OSDPositionX);
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);

		Element = XmlDoc.createElement("positionY");
		text = XmlDoc.createTextNode(OSDPositionY);
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);

		Element = XmlDoc.createElement("dateStyle");
		text = XmlDoc.createTextNode($('#OSDType').val());
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);

		Element = XmlDoc.createElement("timeStyle");
		text = XmlDoc.createTextNode($('#HourOSDType').val());
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);

		Element = XmlDoc.createElement("displayWeek");
		if ($("#IsShowWeek").prop("checked")) {
			text = XmlDoc.createTextNode("true");
		} else {
			text = XmlDoc.createTextNode("false");
		}
		Element.appendChild(text);
		DatetimeOverlay.appendChild(Element);
		OSD.appendChild(DatetimeOverlay);
	}
	if ($(XmlDoc).find('channelNameOverlay').length > 0) {
		var channelNameOverlay = $(XmlDoc).find('channelNameOverlay').eq(0);
		if ($("#IsShowChanNme").prop("checked")) {
			$(channelNameOverlay).find('enabled').eq(0).text("true");
		} else {
			$(channelNameOverlay).find('enabled').eq(0).text("false");
		}
		$(channelNameOverlay).find('positionX').eq(0).text(ChannelPositionX);
		$(channelNameOverlay).find('positionY').eq(0).text(ChannelPositionY);
	} else {
		var OSD = XmlDoc.documentElement.getElementsByTagName('VideoOverlay')[0];
		var channelNameOverlay = XmlDoc.createElement("channelNameOverlay");

		var Element = XmlDoc.createElement("enabled");
		if ($("#IsShowChanNme").prop("checked")) {
			text = XmlDoc.createTextNode("true");
		} else {
			text = XmlDoc.createTextNode("false");
		}
		Element.appendChild(text);
		channelNameOverlay.appendChild(Element);

		Element = XmlDoc.createElement("positionX");
		text = XmlDoc.createTextNode(ChannelPositionX);
		Element.appendChild(text);
		channelNameOverlay.appendChild(Element);

		Element = XmlDoc.createElement("positionY");
		text = XmlDoc.createTextNode(ChannelPositionY);
		Element.appendChild(text);
		channelNameOverlay.appendChild(Element);
		OSD.appendChild(channelNameOverlay);
	}
	if ($(XmlDoc).find('TextOverlayList').length > 0) {
		$(XmlDoc).find('TextOverlayList').eq(0).remove();
	}
	if ($(XmlDoc).find('frontColorMode').length > 0) {
		$(XmlDoc).find('frontColorMode').eq(0).text($('#selFontColorType').val());
		if ("customize" === $('#selFontColorType').val()) {
			var szColor = $('#txtFontColor').css("backgroundColor").replace("#", "");
			if (szColor.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/) !== null) {
				szColor = szColor.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
				szColor = (("0" + parseInt(szColor[1]).toString(16)).slice(-2) + ("0" + parseInt(szColor[2]).toString(16)).slice(-2) + ("0" + parseInt(szColor[3]).toString(16)).slice(-2));
			}
			$(XmlDoc).find('frontColor').eq(0).text(szColor);
		}
	}

	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1/overlays";
	$.ajax({
		type:"PUT",
		url:szURL,
		data:XmlDoc,
		async:false,
		processData:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function () {
			GetOSDInfo();//重新获取OSD显示信息
		},
		complete:function (xhr, textStatus) {
			SaveState(xhr);
		}
	});
}
/*************************************************
 Function:        EnableDate
 Description:    是否启用显示日期
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function EnableDate() {
	if ($("#IsShowOSD").prop("checked")) {
		$("#IsShowWeek").prop("disabled", false);
		$("#OSDType").prop("disabled", false);
		$("#OSDXPos").prop("disabled", false);
		$("#OSDYPos").prop("disabled", false);
		$("#HourOSDType").prop("disabled", false);
	} else {
		$("#IsShowWeek").prop("disabled", true);
		$("#OSDType").prop("disabled", true);
		$("#OSDXPos").prop("disabled", true);
		$("#OSDYPos").prop("disabled", true);
		$("#HourOSDType").prop("disabled", true);
	}
	var strTemp = HWP.GetTextOverlay();
	if (strTemp != "") {
		var xmlDoc = parseXmlFromStr(strTemp);
		if ($("#IsShowOSD").prop("checked")) {
			$(xmlDoc).find('DateTimeOverlay').eq(0).find('enabled').eq(0).text("true");
		} else {
			$(xmlDoc).find('DateTimeOverlay').eq(0).find('enabled').eq(0).text("false");
		}
	}

	strTemp = xmlToStr(xmlDoc);
	HWP.SetTextOverlay(strTemp);
}
/*************************************************
 Function:        EnabledChanNme
 Description:    是否显示通道名称
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function EnabledChanNme() {
	if ($("#IsShowChanNme").prop("checked")) {
		$("#ChannelName").prop("disabled", false);
	} else {
		$("#ChannelName").prop("disabled", true);
	}
	var strTemp = HWP.GetTextOverlay();
	if (strTemp != "") {
		var xmlDoc = parseXmlFromStr(strTemp);
		if ($("#IsShowChanNme").prop("checked")) {
			$(xmlDoc).find('channelNameOverlay').eq(0).find('enabled').eq(0).text("true");
		} else {
			$(xmlDoc).find('channelNameOverlay').eq(0).find('enabled').eq(0).text("false");
		}
	}

	strTemp = xmlToStr(xmlDoc);
	HWP.SetTextOverlay(strTemp);
}
/*************************************************
 Function:        EnabledWeek
 Description:    是否显示星期
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function EnabledWeek() {
	var strTemp = HWP.GetTextOverlay();
	if (strTemp != "") {
		var xmlDoc = parseXmlFromStr(strTemp);
		if ($("#IsShowWeek").prop("checked")) {
			$(xmlDoc).find('displayWeek').eq(0).text("true");
		} else {
			$(xmlDoc).find('displayWeek').eq(0).text("false");
		}
	}

	strTemp = xmlToStr(xmlDoc);
	HWP.SetTextOverlay(strTemp);
}
/*************************************************
 Function:        GetChannelName
 Description:    获取通道名称
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetChannelName() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1";
	$.ajax({
		type:"GET",
		url:szURL,
		async:false,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			m_szChanNameXmlStr = xhr.responseText;
			$("#ChannelName").val($(xmlDoc).find('name').eq(0).text());
		}
	});
}
/*************************************************
 Function:        SetChannelName
 Description:    设置通道名称
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetChannelName() {
	var xmlDoc = new createxmlDoc();
	var Instruction = xmlDoc.createProcessingInstruction("xml", "version='1.0' encoding='utf-8'");
	xmlDoc.appendChild(Instruction);

	var Root = xmlDoc.createElement("VideoInputChannel");

	var Element = xmlDoc.createElement("id");
	var text = xmlDoc.createTextNode("1");
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("inputPort");
	text = xmlDoc.createTextNode("1");
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("name");
	text = xmlDoc.createTextNode($("#ChannelName").val());
	Element.appendChild(text);
	Root.appendChild(Element);
	
	xmlDoc.appendChild(Root);

	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/System/Video/inputs/channels/1";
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
 Function:        CreateOSDDateInfo
 Description:    创建设置给插件的叠加信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function CreateOSDDateInfo() {
	var xmlDoc = new createxmlDoc();
	var Instruction = xmlDoc.createProcessingInstruction("xml", "version='1.0' encoding='utf-8'");
	xmlDoc.appendChild(Instruction);

	var Root = xmlDoc.createElement("OSD");

	var Element = xmlDoc.createElement("videoResolutionWidth");
	var text = xmlDoc.createTextNode('704');
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("videoResolutionHeight");
	if (m_iVideoOutNP == 'PAL') {
		text = xmlDoc.createTextNode('576');
	} else {
		text = xmlDoc.createTextNode('480');
	}
	Element.appendChild(text);
	Root.appendChild(Element);

	Element = xmlDoc.createElement("fontSize");
	text = xmlDoc.createTextNode($("#OSDFontSize").val());
	Element.appendChild(text);
	Root.appendChild(Element);

	var channelNameOverlay = xmlDoc.createElement("channelNameOverlay");
	Element = xmlDoc.createElement("enabled");
	if ($("#IsShowChanNme").prop("checked")) {
		text = xmlDoc.createTextNode('true');
	} else {
		text = xmlDoc.createTextNode('false');
	}
	Element.appendChild(text);
	channelNameOverlay.appendChild(Element);

	Element = xmlDoc.createElement("ChannelName");
	text = xmlDoc.createTextNode($("#ChannelName").val());
	Element.appendChild(text);
	channelNameOverlay.appendChild(Element);

	Element = xmlDoc.createElement("positionX");
	text = xmlDoc.createTextNode($("#ChannelNameXPos").val());
	Element.appendChild(text);
	channelNameOverlay.appendChild(Element);

	Element = xmlDoc.createElement("positionY");
	if (m_iVideoOutNP == 'PAL') {
		text = xmlDoc.createTextNode(576 - parseInt($("#ChannelNameYPos").val(), 10));
	} else {
		text = xmlDoc.createTextNode(480 - parseInt($("#ChannelNameYPos").val(), 10));
	}
	Element.appendChild(text);
	channelNameOverlay.appendChild(Element);
	Root.appendChild(channelNameOverlay);

	var DateTimeOverlay = xmlDoc.createElement("DateTimeOverlay");
	Element = xmlDoc.createElement("enabled");
	if ($("#IsShowOSD").prop("checked")) {
		text = xmlDoc.createTextNode('true');
	} else {
		text = xmlDoc.createTextNode('false');
	}
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);

	Element = xmlDoc.createElement("type");
	text = xmlDoc.createTextNode($("#OSDType").val());
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);

	Element = xmlDoc.createElement("clockType");
	text = xmlDoc.createTextNode($('#HourOSDType').val());
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);

	Element = xmlDoc.createElement("displayWeek");
	if ($("#IsShowWeek").prop("checked")) {
		text = xmlDoc.createTextNode("true");
	} else {
		text = xmlDoc.createTextNode("false");
	}
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);

	Element = xmlDoc.createElement("positionX");
	text = xmlDoc.createTextNode($("#OSDXPos").val());
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);

	Element = xmlDoc.createElement("positionY");
	if (m_iVideoOutNP == 'PAL') {
		text = xmlDoc.createTextNode(576 - parseInt($("#OSDYPos").val(), 10));
	} else {
		text = xmlDoc.createTextNode(480 - parseInt($("#OSDYPos").val(), 10));
	}
	Element.appendChild(text);
	DateTimeOverlay.appendChild(Element);
	Root.appendChild(DateTimeOverlay);

	xmlDoc.appendChild(Root);
	return xmlToStr(xmlDoc);
}
/*************************************************
 Function:        SetHourOSDType
 Description:    切换时间格式时重新设置传入插件的信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetHourOSDType() {
	var strTemp = HWP.GetTextOverlay();
	if (strTemp != "") {
		var xmlDoc = parseXmlFromStr(strTemp);
		$(xmlDoc).find('clockType').eq(0).text($('#HourOSDType').val());
	}

	strTemp = xmlToStr(xmlDoc);
	HWP.SetTextOverlay(strTemp);
}
/*************************************************
 Function:        SetOSDType
 Description:    切换日期格式时重新设置传入插件的信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetOSDType() {
	var strTemp = HWP.GetTextOverlay();
	if (strTemp != "") {
		var xmlDoc = parseXmlFromStr(strTemp);
		$(xmlDoc).find('Type').eq(0).text($('#OSDType').val());
	}

	strTemp = xmlToStr(xmlDoc);
	HWP.SetTextOverlay(strTemp);
}