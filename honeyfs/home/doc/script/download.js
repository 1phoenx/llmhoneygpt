var m_szPictureFormat = ".jpg";  //图片的扩展名
var m_szRecordFormat = ".mp4";  //图片的扩展名

var m_szFileStartTimeSet = new Array();  //文件开始时间集合
var m_szFileEndTimeSet = new Array();  //文件结束时间集合
var m_szPictureSizeSet = new Array();   //图片大小集合
var m_szPictureNameSet = new Array();   //图片名字集合
var m_szURISet = new Array();
var m_szTableFileName = new Array();   //单元格中回放文件名


var m_bDownloadPos = 0;      //判断是否已经开始下载
var m_iNowDown = 0;    //正在下载的文件序号
var ClockTime = 0;  //下载时钟	

var m_iCurPictureNumber = 0;  //搜索文件当前页记录数
var m_iHavePictureNumber = 0;  //搜索文件总数
var m_iHavePage = 0; //搜索记录共有几页
var m_iNowPage = 1; //搜索记录当前页
var m_iSearchTimes = 0;
var m_bFirst = true;

var m_iSelectFile = -1;  //选中的文件序号
var m_iPerNum = 100; //下载文件的记录分页每页显示条数
var m_iDownloadID = -1;

var g_lxdDownload = null;
var g_transStack = null;

var g_szFileType = "record";
var g_bSupportLineDect = false; //是否支持越界侦测
var g_bIsSearching = false;  //是否正在搜索
var g_iDeviceMinusLocalTime = 0; //设备与本地的时间差
/*************************************************
 Function:        InitDownload
 Description:    初始化下载
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function InitDownload() {
	m_szUserPwdValue = $.cookie('userInfo' + m_lHttpPort);
	if (m_szUserPwdValue == null) {
		window.close();
		return;
	}
	var szUrl = decodeURI(document.URL);
	var iIndex = szUrl.indexOf("FileType=");
	if (iIndex != -1) {
		g_szFileType = szUrl.substring(iIndex + 9, szUrl.length);
	}
	
	isSupportLineDect();

	if (g_szFileType == "record") {
		$("#PictureType").hide();
		$("#VideoType").show();
		if (g_bSupportLineDect) {
			$("<option value='LineDetection' name='aLineDetecton'></option>").appendTo("#VideoType");
		}
		$("#DownloadBtn").find(".downloadbg").eq(0).attr("class", "downloadrecord");
	} else {
		$("#PictureType").show();
		$("#VideoType").hide();
		if (g_bSupportLineDect) {
			$("<option value='LineDetection' name='aLineDetecton'></option>").appendTo("#PictureType");
		}
	}

	g_transStack = new TransStack();
	ChangeLan();

	var szInfo = translator.translateNode(g_lxdDownload, 'laPlugin');
	if (!checkPlugin('0', szInfo)) {
		return;
	}
	m_PreviewOCX = document.getElementById("PreviewActiveX");

	GetNowTime();
}

/*************************************************
 Function:        GetNowTime
 Description:    获取当前日期
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function GetNowTime() {
	var myDate = new Date();
	var iYear = myDate.getFullYear();
	var iMon = myDate.getMonth();
	var iDay = myDate.getDate();
	iMon = parseInt(iMon) + 1;
	if (iMon <= 9) {
		iMon = '0' + iMon;
	}
	var szNowTime = iYear + "-" + iMon + "-" + iDay + " 00:00:00";
	document.getElementById("begintime").value = szNowTime;
	document.getElementById("endtime").value = iYear + "-" + iMon + "-" + iDay + " 23:59:59";
}
/*************************************************
 Function:        searchFile
 Description:    图片搜索
 Input:            iType:搜索类型,1:非首次搜索
 Output:            无
 return:            无
 *************************************************/
function searchFile(iType) {
	var xmlDoc = new createxmlDoc();
	var Instruction = xmlDoc.createProcessingInstruction("xml", "version='1.0' encoding='utf-8'");
	xmlDoc.appendChild(Instruction);

	var Root = xmlDoc.createElement('CMSearchDescription');

	var searchID = xmlDoc.createElement('searchID');
	var text = xmlDoc.createTextNode(new UUID());
	searchID.appendChild(text);
	Root.appendChild(searchID);

	var trackList = xmlDoc.createElement('trackIDList');
	var track = xmlDoc.createElement('trackID');
	text = xmlDoc.createTextNode(g_szFileType == "record" ? "101" : "120");
	track.appendChild(text);
	trackList.appendChild(track);
	Root.appendChild(trackList);

	var szStartTime = document.getElementById("begintime").value;
	var szStopTime = document.getElementById("endtime").value;

	if (Date.parse(szStopTime.replace(/-/g, "/")) - Date.parse(szStartTime.replace(/-/g, "/")) < 0) {
		alert(translator.translateNode(g_lxdDownload, 'jsTimeSegmentErrorTips'));
		return;
	}

	szStartTime = convertToUTCTime(szStartTime);
	szStopTime = convertToUTCTime(szStopTime);


	var timeSpanList = xmlDoc.createElement('timeSpanList');
	var timeSpan = xmlDoc.createElement('timeSpan');

	var startTime = xmlDoc.createElement('startTime');
	text = xmlDoc.createTextNode(szStartTime.replace(" ", "T") + "Z");
	startTime.appendChild(text);
	timeSpan.appendChild(startTime);

	var endTime = xmlDoc.createElement('endTime');
	text = xmlDoc.createTextNode(szStopTime.replace(" ", "T") + "Z");
	endTime.appendChild(text);
	timeSpan.appendChild(endTime);

	timeSpanList.appendChild(timeSpan);
	Root.appendChild(timeSpanList);

	if (g_szFileType == "picture") {
		var contentTypeList = xmlDoc.createElement('contentTypeList');
		var contentType = xmlDoc.createElement('contentType');
		text = xmlDoc.createTextNode("metadata");
		contentType.appendChild(text);
		contentTypeList.appendChild(contentType);
		Root.appendChild(contentTypeList);
	}

	var maxResults = xmlDoc.createElement('maxResults');
	text = xmlDoc.createTextNode("40");//暂定一次返回40条
	maxResults.appendChild(text);
	Root.appendChild(maxResults);

	var searchResultsPosition = xmlDoc.createElement('searchResultPostion');
	text = xmlDoc.createTextNode('0');
	searchResultsPosition.appendChild(text);
	Root.appendChild(searchResultsPosition);

	var metadataList = xmlDoc.createElement('metadataList');
	var metadataDescriptor = xmlDoc.createElement('metadataDescriptor');
	if (g_szFileType == "record") {
		var szMetadataDes = "//metadata.psia.org/" + $("#VideoType").val();
	} else {
		var szMetadataDes = "//recordType.meta.hikvision.com/" + $("#PictureType").val();
	}
	text = xmlDoc.createTextNode(szMetadataDes);
	metadataDescriptor.appendChild(text);
	metadataList.appendChild(metadataDescriptor);
	Root.appendChild(metadataList);

	xmlDoc.appendChild(Root);
	m_oSearchXml = xmlDoc;

	if (1 == iType) {
		m_oSearchXml.documentElement.getElementsByTagName('searchResultPostion')[0].childNodes[0].nodeValue = 40 * m_iSearchTimes;
		xmlDoc = m_oSearchXml;
	} else {
		g_iDeviceMinusLocalTime = getDeviceMinusLocalTime(); //获取设备与本地时间差
		m_szFileStartTimeSet.length = 0;
		m_szFileEndTimeSet.length = 0;
		m_szPictureSizeSet.length = 0;
		m_szPictureNameSet.length = 0;
		m_szURISet.length = 0;
		var iRowNum = document.getElementById("fileTableList").rows.length;
		for (var i = 1; i < iRowNum; i++) {
			document.getElementById("fileTableList").deleteRow(1);
		}
		m_iHavePictureNumber = 0;
		m_bFirst = true;
	}

	$("#Page").css("text-align", "left");
	$("#Page").html(translator.translateNode(g_lxdDownload, 'SearchingTips'));

	$.ajax({
		type:"POST",
		url:m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/search/",
		async:true,
		timeout:15000,
		processData:false,
		data:xmlDoc,
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
			if (g_bIsSearching && iType != 1) {
				return false;
			}
			g_bIsSearching = true;
		},
		complete:function (xhr, textStatus) {
			if (403 == xhr.status) {
				m_iSearchTimes = 0;
				m_oSearchXml = null;
				g_transStack.push(function () {
					showTips('', translator.translateNode(g_lxdDownload, 'jsNoOperationRight'));
				}, true);
				document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + "0" + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsPrevPageTips') + "</span>&nbsp;" + "0/0" + "&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
				$("#Page").css("text-align", "right");
				g_bIsSearching = false;
			} else if (200 == xhr.status) {
				var xmlDoc = xhr.responseXML;
				var szResXml = xhr.responseText;

				if ("MORE" == $(xmlDoc).find('responseStatusStrg').eq(0).text()) {
					for (var i = 0; i < $(xmlDoc).find('searchMatchItem').length; i++) {
						var szFileStartTime = $(xmlDoc).find('startTime').eq(i).text();
						m_szFileStartTimeSet.push((szFileStartTime.replace('T', ' ')).replace('Z', ''));
						var szFileEndTime = $(xmlDoc).find('endTime').eq(i).text();
						m_szFileEndTimeSet.push((szFileEndTime.replace('T', ' ')).replace('Z', ''));
						var szPlaybackURI = $(xmlDoc).find('playbackURI').eq(i).text();
						m_szURISet.push(szPlaybackURI);
						var szFileName = szPlaybackURI.substring(szPlaybackURI.indexOf("name=") + 5, szPlaybackURI.indexOf("&size="));
						var szFileSize = szPlaybackURI.substring(szPlaybackURI.indexOf("size=") + 5, szPlaybackURI.length);
						m_szPictureNameSet.push(szFileName);
						m_szPictureSizeSet.push(szFileSize);
					}
					m_iSearchTimes++;
					searchFile(1);

					if (m_bFirst && m_szPictureNameSet.length >= m_iPerNum) {
						m_iNowPage = 1;
						for (var m = 0; m < m_iPerNum; m++) {
							insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
						}
						m_iCurPictureNumber = m_iPerNum;
						m_bFirst = false;
					}
				} else if ("OK" == $(xmlDoc).find('responseStatusStrg').eq(0).text()) {
					m_iSearchTimes = 0;
					m_oSearchXml = null;
					for (var i = 0; i < $(xmlDoc).find('searchMatchItem').length; i++) {
						var szFileStartTime = $(xmlDoc).find('startTime').eq(i).text();
						m_szFileStartTimeSet.push((szFileStartTime.replace('T', ' ')).replace('Z', ''));
						var szFileEndTime = $(xmlDoc).find('endTime').eq(i).text();
						m_szFileEndTimeSet.push((szFileEndTime.replace('T', ' ')).replace('Z', ''));
						var szPlaybackURI = $(xmlDoc).find('playbackURI').eq(i).text();
						m_szURISet.push(szPlaybackURI);
						var szFileName = szPlaybackURI.substring(szPlaybackURI.indexOf("name=") + 5, szPlaybackURI.indexOf("&size="));
						var szFileSize = szPlaybackURI.substring(szPlaybackURI.indexOf("size=") + 5, szPlaybackURI.length);
						m_szPictureNameSet.push(szFileName);
						m_szPictureSizeSet.push(szFileSize);
					}

					m_iHavePictureNumber = m_szPictureNameSet.length;

					if (m_iHavePictureNumber % m_iPerNum == 0) {
						m_iHavePage = parseInt(m_iHavePictureNumber / m_iPerNum);
					} else {
						m_iHavePage = parseInt(m_iHavePictureNumber / m_iPerNum) + 1;
					}

					if (m_bFirst) {
						m_iNowPage = 1;
						if (m_iHavePictureNumber > m_iPerNum) {
							for (var m = 0; m < m_iPerNum; m++) {
								insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
							}
							m_iCurPictureNumber = m_iPerNum;
						} else {
							for (var m = 0; m < m_iHavePictureNumber; m++) {
								insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
							}
							m_iCurPictureNumber = m_iHavePictureNumber;
						}
						m_bFirst = false;
					}

					if (m_szPictureNameSet.length > 0) {
						document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, 'jsPrevPageTips') + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
					} else {
						document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + "0" + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsPrevPageTips') + "</span>&nbsp;" + "0/0" + "&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
					}

					$("#Page").css("text-align", "right");
					$('#laPictureSearchTips').html('');
					$('#divPictureSearchTips').hide();
					g_bIsSearching = false;
				} else if ("NO MATCHES" == xmlDoc.documentElement.getElementsByTagName('responseStatusStrg')[0].childNodes[0].nodeValue) {
					m_iSearchTimes = 0;
					m_oSearchXml = null;
					if (g_szFileType == "picture") {
						g_transStack.push(function () {
							showTips("", translator.translateNode(g_lxdDownload, 'jsNoPictureTip'));
						}, true);
					} else {
						g_transStack.push(function () {
							showTips('', translator.translateNode(g_lxdDownload, 'szTips3'));
						}, true);
					}
					document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + "0" + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsPrevPageTips') + "</span>&nbsp;" + "0/0" + "&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
					$("#Page").css("text-align", "right");
					g_bIsSearching = false;
				}
			} else {
				document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + "0" + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsPrevPageTips') + "</span>&nbsp;" + "0/0" + "&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer; border-bottom:1px solid #000;'>" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
				$("#Page").css("text-align", "right");

				m_iSearchTimes = 0;
				m_oSearchXml = null;
				if (g_szFileType == "picture") {
					g_transStack.push(function () {
						showTips('', translator.translateNode(g_lxdDownload, 'jsSearchPicFailed'));
					}, true);
				} else {
					g_transStack.push(function () {
						showTips('', translator.translateNode(g_lxdDownload, 'szTips1'));
					}, true);
				}
				g_bIsSearching = false;
			}
		}
	});
}


/*************************************************
 Function:        DeleteFile
 Description:    删除List中的所有文件条目
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function DeleteFile() {
	if (m_iCurPictureNumber == 0) {
		return;
	}
	for (var i = 0; i < m_iCurPictureNumber; i++) {
		m_szTableFileName[i] = "";
		document.getElementById("fileTableList").deleteRow(1);
	}
}
/*************************************************
 Function:        NextPage
 Description:    List下一页
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function NextPage() {
	if (m_iNowPage == m_iHavePage || m_bDownloadPos == 1) {
		return;
	}
	DeleteFile();
	m_iNowPage++;
	if (m_iNowPage == m_iHavePage) {
		m_iCurPictureNumber = m_iHavePictureNumber - m_iPerNum * (m_iNowPage - 1);
		for (var m = m_iPerNum * (m_iNowPage - 1); m < m_iHavePictureNumber; m++) {
			insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
		}
	} else {
		m_iCurPictureNumber = m_iPerNum;
		for (var m = m_iPerNum * (m_iNowPage - 1); m < m_iPerNum * m_iNowPage; m++) {
			insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
		}
	}
	m_iSelectFile = m_iPerNum * (m_iNowPage - 1) + 1;
	$("#SelectAll").prop("checked", false);
	document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, "TotalTips") + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, "TiaoTips") + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, "jsFirstPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, "jsPrevPageTips") + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, "jsNextPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, "jsLastPageTips") + "</span>&nbsp;&nbsp;";
}
/*************************************************
 Function:        LastPage
 Description:    List上一页
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function LastPage() {
	if (m_iNowPage == 1 || m_bDownloadPos == 1) {
		return;
	}
	DeleteFile();
	m_iNowPage--;
	for (var m = m_iPerNum * (m_iNowPage - 1); m < m_iPerNum * m_iNowPage; m++) {
		insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
	}
	m_iCurPictureNumber = m_iPerNum;
	m_iSelectFile = m_iPerNum * (m_iNowPage - 1) + 1;
	$("#SelectAll").prop("checked", false);
	document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, "TotalTips") + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, "TiaoTips") + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, "jsFirstPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, "jsPrevPageTips") + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, "jsNextPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, "jsLastPageTips") + "</span>&nbsp;&nbsp;";
}
/*************************************************
 Function:        FirstPage
 Description:    List首页
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function FirstPage() {
	if (1 == m_iNowPage || 1 == m_bDownloadPos) {
		return;
	}
	DeleteFile();
	m_iNowPage = 1;
	for (var m = 0; m < m_iPerNum; m++) {
		insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
	}
	m_iCurPictureNumber = m_iPerNum;
	m_iSelectFile = m_iPerNum * (m_iNowPage - 1) + 1;
	$("#SelectAll").prop("checked", false);
	document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, "TotalTips") + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, "TiaoTips") + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, "jsFirstPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, "jsPrevPageTips") + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, "jsNextPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, "jsLastPageTips") + "</span>&nbsp;&nbsp;";
}
/*************************************************
 Function:        AfterPage
 Description:    List末页
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function AfterPage() {
	if (m_iNowPage == m_iHavePage || 1 == m_bDownloadPos) {
		return;
	}
	DeleteFile();
	m_iNowPage = m_iHavePage;
	for (var m = (m_iHavePage - 1) * m_iPerNum; m < m_iHavePictureNumber; m++) {
		insertFile((m + 1), m_szPictureNameSet[m], m_szFileStartTimeSet[m], m_szPictureSizeSet[m]);
	}
	m_iCurPictureNumber = m_iHavePictureNumber - (m_iHavePage - 1) * m_iPerNum;
	m_iSelectFile = m_iPerNum * (m_iNowPage - 1) + 1;
	$("#SelectAll").prop("checked", false);
	document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, "TotalTips") + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, "TiaoTips") + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, "jsFirstPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, "jsPrevPageTips") + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, "jsNextPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, "jsLastPageTips") + "</span>&nbsp;&nbsp;";
}


/*************************************************
 Function:        insertFile
 Description:    插入图片条目信息到List中
 Input:            iNo: 图片序号
 strFileName b : 文件名
 strFileDate : 图片记录时间
 strFileSize e : 图片大小
 Output:            无
 return:            无
 *************************************************/
function insertFile(iNo, strFileName, strFileDate, strFileSize) {
	var iFileSize = parseInt(strFileSize, 10);

	var ObjTr;
	var ObjTd;
	ObjTr = document.getElementById("fileTableList").insertRow(document.getElementById("fileTableList").rows.length);
	ObjTr.style.height = 16;
	ObjTr.style.color = "#000000";
	ObjTr.style.cursor = "pointer";
	ObjTr.align = "center";
	$(ObjTr).bind('click', {iIndex:iNo}, function (event) {
		var i = parseInt(event.data.iIndex)
		SelectFile(i);
	});

	for (j = 0; j < document.getElementById("fileTableList").rows[0].cells.length; j++) {
		ObjTd = ObjTr.insertCell(j);
		ObjTd.style.color = "#000000";
		ObjTd.align = "center";
		if ((iNo % 2) == 0) {
			ObjTd.bgColor = "#F5F5F5";
		} else {
			ObjTd.bgColor = "#D2D2D2";
		}
		switch (j) {
			case 0:
				ObjTd.innerHTML = "<div><input name='box" + iNo + "' id='box" + iNo + "' type='checkbox' value='0' onClick='CheckAll()'></div>";
				ObjTd.id = "PictureA" + iNo;
				ObjTd.width = "56";
				break;
			case 1:
				ObjTd.innerHTML = iNo;
				ObjTd.id = "PictureB" + iNo;
				ObjTd.width = "56";
				break;
			case 2:
				ObjTd.innerHTML = strFileName;
				ObjTd.id = "PictureC" + strFileName;
				ObjTd.width = "200";
				break;
			case 3:
				ObjTd.innerHTML = convertToLocalTime(strFileDate, g_iDeviceMinusLocalTime);
				ObjTd.id = "PictureD" + iNo;
				ObjTd.width = "156";
				break;
			case 4:
				ObjTd.id = "PictureE" + iNo;
				ObjTd.width = "100";
				if (iFileSize == 0) {
					ObjTd.innerHTML = "1 KB";
				} else {
					if (iFileSize > (1024 * 1024)) {
						ObjTd.innerHTML = parseInt(iFileSize / (1024 * 1024), 10) + " MB";
					} else {
						ObjTd.innerHTML = parseInt(iFileSize / 1024, 10) + " KB";
					}
				}
				break;
			case 5:
				ObjTd.id = "downProcess" + iNo;
				ObjTd.width = "143";
				break;
			default:
				break;
		}
	}
	m_szTableFileName[iNo - 1] = strFileName;
}

/*************************************************
 Function:        SelectFile
 Description:    选中某个回放文件
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SelectFile(iIndex) {
	if (1 == m_bDownloadPos) {
		return;
	}
	if (m_iSelectFile == iIndex) {
		return;
	}
	var oSelObj = document.getElementById("fileTableList").rows[iIndex - (m_iNowPage - 1) * m_iPerNum];
	for (var j = 0; j < oSelObj.cells.length; j++) {
		oSelObj.cells[j].style.color = "#ffffff";
		oSelObj.cells[j].style.backgroundColor = "#2882E2";
	}
	if (m_iSelectFile != -1) {
		oSelObj = document.getElementById("fileTableList").rows[m_iSelectFile - (m_iNowPage - 1) * m_iPerNum];
		if (m_iSelectFile % 2 == 0) {
			for (var i = 0; i < oSelObj.cells.length; i++) {
				oSelObj.cells[i].style.color = "#000000";
				oSelObj.cells[i].style.backgroundColor = "#F5F5F5";
			}
		} else {
			for (var i = 0; i < oSelObj.cells.length; i++) {
				oSelObj.cells[i].style.color = "#000000";
				oSelObj.cells[i].style.backgroundColor = "#D2D2D2";
			}
		}
	}
	m_iSelectFile = iIndex;
}

/*************************************************
 Function:        CheckAll
 Description:    勾选其中一个checkbox后判断是否已经全选
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function CheckAll() {
	var iHaveSelect = 0; //已经选中的checkbox数目
	for (var i = (m_iNowPage - 1) * m_iPerNum; i < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); i++) {
		if ($("#box" + (i + 1)).prop("checked")) {
			iHaveSelect++;
		}
	}
	if (iHaveSelect == m_iCurPictureNumber) {
		$("#SelectAll").prop("checked", true);
	} else {
		$("#SelectAll").prop("checked", false);
	}
}

/*************************************************
 Function:        SelectAllFile
 Description:    选中所有回放文件
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function SelectAllFile() {
	if ($("#SelectAll").prop("checked")) {
		for (var i = (m_iNowPage - 1) * m_iPerNum; i < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); i++) {
			$("#box" + (i + 1)).prop("checked", true);
		}
	} else {
		for (var i = (m_iNowPage - 1) * m_iPerNum; i < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); i++) {
			$("#box" + (i + 1)).prop("checked", false);
		}
	}
}

/*************************************************
 Function:        downloadFile
 Description:    下载文件
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function downloadFile() {
	Tips1 = translator.translateNode(g_lxdDownload, "jsTips1");
	Tips2 = translator.translateNode(g_lxdDownload, "jsTips2");
	var iSelectFile = 0; //是否有选中文件
	var iFailNum = 0;    //文件下载失败的数量
	if (m_iDownloadID >= 0) {
		Warning = confirm(Tips1);
		if (Warning) {
			if (0 == m_PreviewOCX.HWP_StopDownload(m_iDownloadID)) {
				m_iDownloadID = -1;
				for (var k = (m_iNowPage - 1) * m_iPerNum; k < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); k++) {
					$("#box" + (k + 1)).prop("disabled", false);
				}
				$("#SelectAll").prop("disabled", false);
				clearInterval(ClockTime);
				$("#laDownloadBtn").html(translator.translateNode(g_lxdDownload, "DownloadBtn"));
			}
			return;
		} else {
			return;
		}
	}
	for (var i = (m_iNowPage - 1) * m_iPerNum; i < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); i++) {
		if ($("#box" + (i + 1)).prop("checked")) {
			m_iNowDown = i;
			var szDownXml = '<?xml version="1.0"?><downloadRequest><playbackURI>rtsp://' + m_szHostName + '/Streaming/tracks/' + (g_szFileType == "record" ? 101 : 120) + '?starttime=' + m_szFileStartTimeSet[m_iNowDown].replace(" ", "T") + 'Z&amp;endtime=' + m_szFileEndTimeSet[m_iNowDown].replace(" ", "T") + 'Z&amp;name=' + m_szPictureNameSet[m_iNowDown] + '&amp;size=' + m_szPictureSizeSet[m_iNowDown] + '</playbackURI></downloadRequest>'

			try {
				m_iDownloadID = m_PreviewOCX.HWP_StartDownloadEx(m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/download", m_szUserPwdValue, m_szPictureNameSet[m_iNowDown] + (g_szFileType == "record" ? m_szRecordFormat : m_szPictureFormat), szDownXml, "");
			} catch (e) {
				m_iDownloadID = -1;
			}

			if (m_iDownloadID < 0) {
				var iErrorValue = m_PreviewOCX.HWP_GetLastError();
				iSelectFile++;
				iFailNum++;
				if (34 == iErrorValue) { // 多浏览器待测，wuyang
					var cbFunc = function () {
						$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "Downloaded"));
					};
					cbFunc.i = i;
					g_transStack.push(cbFunc, true);
				} else if (33 == iErrorValue) {
					var cbFunc = function () {
						$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "FreeSpaceTips"));
					};
					cbFunc.i = i;
					g_transStack.push(cbFunc, true);
				} else {
					var cbFunc = function () {
						$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "jsDownloadFailed"));
					};
					cbFunc.i = i;
					g_transStack.push(cbFunc, true);
				}
				continue;
			}
			//DownTiao();
			if (ClockTime) {
				clearInterval(ClockTime);
				ClockTime = 0;
			}
			ClockTime = setInterval("DownProcess()", 1000);
			iSelectFile++;
			//alert(m_szTableFileName[i])
			$("#laDownloadBtn").html(translator.translateNode(g_lxdDownload, "stop"));
			break;
		}
	}
	if (iSelectFile == 0) {
		alert(Tips2);
		return;
	}
	if (iSelectFile == iFailNum) {
		return;
	}
	for (var j = (m_iNowPage - 1) * m_iPerNum; j < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); j++) {
		$("#box" + (j + 1)).prop("disabled", true);
	}
	$("#SelectAll").prop("disabled", true);
}

/*************************************************
 Function:        DownProcess
 Description:    下载进度
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function DownProcess() {
	if (m_iDownloadID < 0) {
		return;
	}
	var szAreaNameInfo = "<img src='../images/config/tips.gif' class='verticalmiddle'>&nbsp;";
	var iStatus = m_PreviewOCX.HWP_GetDownloadStatus(m_iDownloadID);
	if (0 == iStatus) {
		var iProcess = m_PreviewOCX.HWP_GetDownloadProgress(m_iDownloadID);
		if (iProcess < 0) {
			clearInterval(ClockTime);
			ClockTime = 0;
			//alert(translator.translateNode(g_lxdDownload, 'tipsGetProgress'));
			return;
		} else if (iProcess < 100) {
			$("#downProcess" + (m_iNowDown + 1)).html(iProcess + "%");
			/*$("#upgradeProcess").width(parseInt(iProcess * $("#ServerUping").width() / 100));*/
		} else {
			$("#downProcess" + (m_iNowDown + 1)).html(translator.translateNode(g_lxdDownload, "Downloaded"));
			m_PreviewOCX.HWP_StopDownload(m_iDownloadID);
			m_iDownloadID = -1;
			clearInterval(ClockTime);
			ClockTime = 0;
			$("#DownloadBtn").val(translator.translateNode(g_lxdDownload, "DownloadBtn"));
			for (var i = m_iNowDown + 1; i < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); i++) {
				if ($("#box" + (i + 1)).prop("checked")) {
					m_iNowDown = i;
					var szDownXml = '<?xml version="1.0"?><downloadRequest><playbackURI>rtsp://' + m_szHostName + '/Streaming/tracks/' + (g_szFileType == "record" ? 101 : 120) + '?starttime=' + m_szFileStartTimeSet[m_iNowDown].replace(" ", "T") + 'Z&amp;endtime=' + m_szFileEndTimeSet[m_iNowDown].replace(" ", "T") + 'Z&amp;name=' + m_szPictureNameSet[m_iNowDown] + '&amp;size=' + m_szPictureSizeSet[m_iNowDown] + '</playbackURI></downloadRequest>'

					m_iDownloadID = m_PreviewOCX.HWP_StartDownloadEx(m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/ContentMgmt/download", m_szUserPwdValue, m_szPictureNameSet[m_iNowDown] + (g_szFileType == "record" ? m_szRecordFormat : m_szPictureFormat), szDownXml, "");

					if (m_iDownloadID < 0) {
						var iErrorValue = m_PreviewOCX.HWP_GetLastError();
						if (34 == iErrorValue) { // 多浏览器待测，wuyang
							var cbFunc = function () {
								$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "Downloaded"));
							};
							cbFunc.i = i;
							g_transStack.push(cbFunc, true);
						} else if (33 == iErrorValue) {
							var cbFunc = function () {
								$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "FreeSpaceTips"));
							};
							cbFunc.i = i;
							g_transStack.push(cbFunc, true);
						} else {
							var cbFunc = function () {
								$("#downProcess" + (arguments.callee.i + 1)).html(translator.translateNode(g_lxdDownload, "jsDownloadFailed"));
							};
							cbFunc.i = i;
							g_transStack.push(cbFunc, true);
						}
						continue;
					}
					if (ClockTime) {
						clearInterval(ClockTime);
						ClockTime = 0;
					}
					ClockTime = setInterval("DownProcess()", 1000);
					$("#laDownloadBtn").html(translator.translateNode(g_lxdDownload, "stop"));
					return;
				}
			}
			for (var j = (m_iNowPage - 1) * m_iPerNum; j < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); j++) {
				$("#box" + (j + 1)).prop("disabled", false);
			}
			$("#SelectAll").prop("disabled", false);
			$("#laDownloadBtn").html(translator.translateNode(g_lxdDownload, "DownloadBtn"));
		}
	} else {
		clearInterval(ClockTime);
		m_PreviewOCX.HWP_StopDownload(m_iDownloadID);
		m_iDownloadID = -1;
		$("#downProcess" + (m_iNowDown + 1)).html(translator.translateNode(g_lxdDownload, "jsDownloadFailed"));
		//alert(translator.translateNode(g_lxdDownload, 'tipsGetStatus'));
		for (var j = (m_iNowPage - 1) * m_iPerNum; j < ((m_iNowPage - 1) * m_iPerNum + m_iCurPictureNumber); j++) {
			$("#box" + (j + 1)).prop("disabled", false);
		}
		$("#SelectAll").prop("disabled", false);
		$("#laDownloadBtn").html(translator.translateNode(g_lxdDownload, "DownloadBtn"));
		return;
	}
}

/*************************************************
 Function:        showTips
 Description:    显示提示语
 Input:            title:标题
 strTips: 提示语
 Output:            无
 return:            无
 *************************************************/
var g_iShowTipsTimer;
function showTips(title, strTips) {
	$('#laPictureSearchTips').html(strTips);
	$('#divPictureSearchTips').show();
	clearTimeout(g_iShowTipsTimer);
	g_iShowTipsTimer = setTimeout(function () {
		$('#laPictureSearchTips').html('');
		$('#divPictureSearchTips').hide();
	}, 5000);
}

/*************************************************
 Function:        ChangeLan
 Description:    改变页面语言
 Input:            无
 Output:            无
 return:            无
 *************************************************/
function ChangeLan() {
	g_lxdDownload = translator.getLanguageXmlDoc("Download", $.cookie('language'));
	var lxd = translator.getLanguageXmlDoc("Main", $.cookie('language'));
	var _lxdMain = $(lxd).children("Common")[0];
	var _lxdPlayback = translator.getLanguageXmlDoc("Playback", $.cookie('language'));
	translator.appendLanguageXmlDoc(g_lxdDownload, _lxdMain);
	translator.appendLanguageXmlDoc(g_lxdDownload, _lxdPlayback);
	translator.translatePage(g_lxdDownload, document);

	document.title = translator.translateNode(g_lxdDownload, g_szFileType == "record" ? "title" : "picturetitle");

	if (m_iHavePictureNumber > 0) {
		document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, "TotalTips") + m_iHavePictureNumber + translator.translateNode(g_lxdDownload, "TiaoTips") + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='FirstPage()'>" + translator.translateNode(g_lxdDownload, "jsFirstPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='LastPage()'>" + translator.translateNode(g_lxdDownload, "jsPrevPageTips") + "</span>&nbsp;" + m_iNowPage + "/" + m_iHavePage + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='NextPage()'>" + translator.translateNode(g_lxdDownload, "jsNextPageTips") + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' onClick='AfterPage()'>" + translator.translateNode(g_lxdDownload, "jsLastPageTips") + "</span>&nbsp;&nbsp;";
	} else {
		document.getElementById("Page").innerHTML = translator.translateNode(g_lxdDownload, 'TotalTips') + "0" + translator.translateNode(g_lxdDownload, 'TiaoTips') + "&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' >" + translator.translateNode(g_lxdDownload, 'jsFirstPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' >" + getNodeValue('jsPrevPageTips') + "</span>&nbsp;" + "0/0" + "&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;'  >" + translator.translateNode(g_lxdDownload, 'jsNextPageTips') + "</span>&nbsp;&nbsp;<span style='cursor:pointer;border-bottom:1px solid #000;' >" + translator.translateNode(g_lxdDownload, 'jsLastPageTips') + "</span>&nbsp;&nbsp;";
	}
	if ($('#divPictureSearchTips').css('display') != 'none') {
		g_transStack.translate();
	}
	if (m_iDownloadID < 0) {
		$("#DownloadBtn").val(translator.translateNode(g_lxdDownload, "DownloadBtn"));
	} else {
		$("#DownloadBtn").val(translator.translateNode(g_lxdDownload, "stop"));
	}
}
/*************************************************
 Function:        isSupportLineDect
 Description:    是否支持越界侦测
 Input:          无
 Output:            无
 return:            无
 *************************************************/
function isSupportLineDect() {
	$.ajax({
		type:"GET",
		url:m_lHttp + m_szHostName + ":" + m_lHttpPort + "/ISAPI/Smart/capabilities",
		beforeSend:function (xhr) {
			xhr.setRequestHeader("If-Modified-Since", "0");
			xhr.setRequestHeader("Authorization", "Basic " + m_szUserPwdValue);
		},
		async:false,
		success:function (xmlDoc, textStatus, xhr) {
			g_bSupportLineDect = $(xmlDoc).find("isSupportLineDetection").eq(0).text() == "true";
		},
		error:function (xhr, textStatus, errorThrown) {
			g_bSupportLineDect = false;
		}
	});
}
