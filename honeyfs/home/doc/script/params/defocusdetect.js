var m_szDefocusDectLink = "";   //联动信息
var m_szDeviceDefocusInfo = ""; //从设备获取虚焦信息列表
var g_DefocusDetectSenSlider = null;

/*************************************************
 Function:        DefocusDetectInit
 Description:    初始化虚焦侦测
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function DefocusDetectInit() {
	m_szDefocusDectLink = '';
	m_iPicinform = 1;
	//初始化灵敏度滑动条
	if ($("#dvDefocusDetectSen").html() == "" || g_DefocusDetectSenSlider === null) {
		g_DefocusDetectSenSlider = new neverModules.modules.slider({targetId:"dvDefocusDetectSen",
			sliderCss:"imageslider1",
			barCss:"imageBar2",
			step:1,
			min:1,
			max:100,
			boxCss:"boxBar1",
			bBox:true
		});
		g_DefocusDetectSenSlider.create();
		g_DefocusDetectSenSlider.wsetValue(1);
	}
	GetDefocusDetectInfo();   //获取虚焦信息
}

/*************************************************
 Function:        GetDefocusDetectInfo
 Description:    获取虚焦信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetDefocusDetectInfo() {
	var szURL = m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/DefocusDetection/1";
	$.ajax({
		type:"GET",
		url:szURL,
		async:false, //同步
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success:function (xmlDoc, textStatus, xhr) {
			GetDefocusDetectLink();  //获取联动信息
			m_szDeviceDefocusInfo = xhr.responseText;
			//解析
			$("#EnableDefocusDetect").prop("checked", ($(xmlDoc).find("enabled").eq(0).text() == "true" ? true : false));
			g_DefocusDetectSenSlider.wsetValue(parseInt($(xmlDoc).find("sensitivityLevel").eq(0).text(), 10));
		},
		error:function (xhr, textStatus, errorThrown) {
			m_szDeviceDefocusInfo = "";
			GetDefocusDetectLink();  //获取联动信息
			if (xhr.status == 403) {
				//清除所画区域
				$("input", document).each(function (i) {
					$(this).prop("disabled", true);
				});
				alert(m_szError77);
				$("#SaveConfigBtn").prop('disabled', true); //保存按钮为不可用状态
				return;
			} else {
				alert(m_szError400);
				return;
			}
		}
	});
}

/*************************************************
 Function:        GetDefocusDetectLink
 Description:    获取虚焦侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetDefocusDetectLink() {
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/triggers/defocus-1";
	$.ajax({
			type:"GET",
			url:szURL,
			beforeSend:function (xhr) {
				xhr.setRequestHeader("If-Modified-Since", "0");
				xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			},
			success:function (xmlDoc, textStatus, xhr) {
				m_szDefocusDectLink = xhr.responseText;
				GetDefocusDetailInfo(); //获取后赋值下
			},
			error:function (xhr, textStatus, errorThrown) {
				m_szDefocusDectLink = '';
				GetDefocusDetailInfo(); //获取后赋值下
			}
		});
}

/*************************************************
 Function:        GetDefocusDetailInfo
 Description:    获取虚焦侦测详细参数信息
 Input:            无
 Output:            无
 Return:            无
 *************************************************/
function GetDefocusDetailInfo() {
	CreateAlarmOutputList(g_iAlarmOutNum); 			//列出触发报警输出通道
	$("#MoveEmail").prop("checked", false);
	$("#MoveSoundAlarm").prop("checked", false);
	//$("#MoveMonitorAlarm").prop("checked",false);
	$("#MoveUpload").prop("checked", false);

	var xmlLinkDoc = null;
	if (m_szDefocusDectLink != '') {
		xmlLinkDoc = parseXmlFromStr(m_szDefocusDectLink);
	}
	if (xmlLinkDoc != null) {
		var iMethodNum = $(xmlLinkDoc).find("notificationMethod").length;
		for (i = 0; i < iMethodNum; i++)//报警输入联动信息
		{
			if ("email" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {
				$("#MoveEmail").prop("checked", true);
			}
			if ("beep" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {
				$("#MoveSoundAlarm").prop("checked", true);
			}
			if ("center" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {
				$("#MoveUpload").prop("checked", true);
			}
			if ("focus" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {
				$("#chFoucs").prop("checked", true);
			}
			/*if("monitorAlarm" == $(xmlLinkDoc).find('notificationMethod').eq(i).text()) {
			 $("#MoveMonitorAlarm").prop("checked",true);
			 }*/
		}
		var iAnalogOutPut = $(xmlLinkDoc).find("outputIOPortID").length;
		for (j = 0; j < iAnalogOutPut; j++) {
			var iNo = $(xmlLinkDoc).find("outputIOPortID").eq(j).text();
			for (var i = 0; i < g_iAlarmOutNum; i++) {
				if ((i+1) == iNo) {
					iNo = i;
					break;
				}
			}
			$("#AlarmOutputCheckboxChanO-" + (iNo + 1)).prop("checked", true);
		}
		CheackAlarmOutputAllSel();
	}
}

/*************************************************
 Function:        SetDefocusDectInfo
 Description:    设置虚焦侦测信息
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetDefocusDectInfo() {
	SetDefocusLink();
}

/*************************************************
 Function:        SetDefocusLink
 Description:    设置虚焦侦测联动方式
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SetDefocusLink() {
	var xmlDoc = CreateLinkDoc("defocus");
	var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Event/triggers/defocus-1";
	$.ajax({
		type: "PUT",
		url: szURL,
		data: xmlDoc,
		async: false,
		processData: false,
		beforeSend: function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		success: function (xmlDoc, textStatus, xhr) {
			var szURL = m_lHttp + m_strIp + ":" + m_lHttpPort + "/ISAPI/Smart/DefocusDetection/" + m_iPicinform;

			var xmlDoc = parseXmlFromStr(m_szDeviceDefocusInfo);
			$(xmlDoc).find('enabled').eq(0).text($("#EnableDefocusDetect").prop("checked").toString()); //是否使能
			$(xmlDoc).find('sensitivityLevel').eq(0).text(g_DefocusDetectSenSlider.getValue()); //灵敏度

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
		},
		error: function (xhr, textStatus, errorThrown) {
			SaveState(xhr);
		}
	});
}