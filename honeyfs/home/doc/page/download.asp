<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
<script>
	document.write("<link rel='stylesheet' href='../css/base.css?version=" + new Date() + "' type='text/css' />");
	document.write("<link rel='stylesheet' href='../css/log.css?version=" + new Date() + "' type='text/css' />");
</script>
<title></title>
<script language="javascript">
var m_szBrowser = navigator.appName; //获取浏览器名称
var m_lHttpPort = 80;
var m_iLogNum = 0;  //搜索日志总数
var m_iHaveLogNumber = 0;  //搜索文件总数
var m_iHavePage = 0; //搜索记录共有几页
var m_iNowPage = 1; //搜索记录当前页
var m_iCurLogNumber = 0;
var m_iHaveLogPage = 0; //搜索记录共有几页
var m_iNowLogPage = 1; //搜索记录当前页
var m_iPerLogNum = 100; //下载文件的记录分页每页显示条数
var m_szExit = "是否注销";
</script>
<script type="text/javascript" src="../script/jquery-1.7.1.min.js"></script>
<script type="text/javascript" src="../script/jquery.cookie.js"></script>
<script type="text/javascript" src="../script/LAB.min.js"></script>
<script type="text/javascript" src="My97DatePicker/WdatePicker.js"></script>
<script type="text/javascript" src="../script/uuid.js"></script>
</head>
<body>
<div class="content">
    <div class="contentright">
        <div class="righttitle">
	        <label id='laLogSearch' name='laLogSearch'></label>
	    </div>
	    <div class="column" id="dvDownFileType">
            <span class="paddingleft5"><label id='laPictureType' name='laPictureType'></label></span><br>
            <span class="paddingleft5">
	            <select id="PictureType" class="selectwidth displaynone">
                    <option value="timing" id='PictureType1' name='PictureType1'></option>
                    <option value="alarm" id='PictureType2' name='PictureType2'></option>
                    <option value="motion" id='PictureType3' name='PictureType3'></option>
					<option value="pir" name='laPIRAlarm'></option>
					<option value="wlsensor" name='laWirelessAlarm'></option>
					<option value="callhelp" name='OptCallHelp'></option>
                    <option value="facedetection" name='aFaceDetection'></option>
                    <!--<option value="LineDetection" name='aLineDetecton'></option>-->
                    <option value="FieldDetection" name='aFieldDetecton'></option>
                    <option value="scenechangedetection" name='aSceneChange'></option>
                </select>
                <select id="VideoType" class="selectwidth displaynone">
                    <option value="VideoMotion" name='laAllType'></option>
                    <option value="timing" name='PictureType1'></option>
                    <option value="alarm" name='PictureType2'></option>
                    <option value="motion" name='PictureType3'></option>
					<option value="pir" name='laPIRAlarm'></option>
					<option value="wlsensor" name='laWirelessAlarm'></option>
					<option value="callhelp" name='OptCallHelp'></option>
					<option value="facedetection" name='aFaceDetection'></option>
                    <option value="AudioDetection" name='aAudioDetection'></option>
                    <!--<option value="LineDetection" name='aLineDetecton'></option>-->
                    <option value="FieldDetection" name='aFieldDetecton'></option>
                    <option value="scenechangedetection" name='aSceneChange'></option>
                </select>
	        </span>
	    </div>
	    <div class="column">
	        <span class="paddingleft5">
	            <label id='laStartTime' name='laStartTime'></label>
	        </span><br>
	        <span class="paddingleft5">
	            <input type="text" id="begintime" onclick="CreateCalendar(0)" class="selectwidth Wdate">
	        </span>
	    </div>
	    <div class="column">
	        <span class="paddingleft5"><label id='laEndTime' name='laEndTime'></label></span><br>
	        <span class="paddingleft5"><input type="text" id="endtime" onclick="CreateCalendar(0)" class="selectwidth Wdate"></span>
	    </div>
	    <div class="search" onclick="searchFile()">
	        <span class="searchbg">&nbsp;</span>
	        <label name='laSearch' class="mousepointer"></label>  
	    </div>
        <div id='DownloadBtn' class="search" onclick="downloadFile()">
	        <span class="downloadbg">&nbsp;</span>
	        <label id='laDownloadBtn' name='DownloadBtn' class="mousepointer"></label>  
	    </div>
        <div id="divPictureSearchTips" class="picturetips">
		    <span class="tipspic">&nbsp;</span>
	        <span><label id="laPictureSearchTips"></label></span>
	    </div>
	    <div id="main_plugin" class="plugin0"></div>
    </div>
    <div class="contentleft">
        <div class='logtitle'>
            <table class="tableheader" cellpadding="0" cellspacing="0">
                <tr align="center">
		            <td width="56" class="borderleftnone"><input id='SelectAll' type="checkbox" name="all" class="mousepointer" onclick="SelectAllFile()"></td>
		            <td class="borderwholse" width="56"><label name='laSerialNumber'></label></td>
                    <td class="borderwholse" width="200"><label name='laFileName'></label></td>
                    <td class="borderwholse" width="156"><label id='laPictureData' name='laPictureData'></label></td>
                    <td class="borderwholse" width="100"><label name='laFileSize'></label></td>
                    <td class="borderrightnone" width="143"><label name='laDownloadProcess'></label></td>
                </tr>
            </table>
        </div>
        <div class="logmiddle">
            <table border="0" cellspacing="0" cellpadding="0">
	            <tr>
                    <td valign="top">
		                <table width="711" cellspacing="0" cellpadding="0" id='fileTableList'>
			                <tr height="22px" class="displaynone bgcolor">
                                <td width="56"><input type="checkbox" name="all"></td>
                                <td width="56"><label name='laSerialNumber'></label></td>
        		                <td width="200"><label name='laFileName'></label></td>
        		                <td width="156"><label id='laPictureData' name='laPictureData'></label></td>
                                <td width="100"><label name='laFileSize'></label></td>
                                <td width="143"><label name='laDownloadProcess'></label></td>
                            </tr>
		                </table>
					</td>
	            </tr>
	            <tr><td height="22">&nbsp;</td></tr>
            </table>
        </div>
        <div id="Page" class="logbottom"><label name='laLogPage'></label></div>
    </div>
</div>
<script>
	$LAB
	.script("../script/global_config.js?version=" + new Date()).wait(function () {
		$LAB
		.script("../script/common.js?version=" + global_config.web_version).wait()
		.script("../script/Plugin.js?version=" + global_config.web_version).wait()
		.script("../script/Translator.js?version=" + global_config.web_version).wait()
		.script("../script/download.js?version=" + global_config.web_version).wait(function () {
			InitDownload();
		});		
	});
</script>
</body>
</html>