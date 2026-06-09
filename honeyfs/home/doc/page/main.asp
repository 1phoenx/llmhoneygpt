<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta http-equiv="pragma" content="no-cache">
<meta http-equiv="cache-control" content="no-cache, must-revalidate">
<meta http-equiv="expires" content="0">	
<script>
	document.write("<link rel='stylesheet' href='../css/base.css?version=" + new Date() + "' type='text/css' />");
	document.write("<link rel='stylesheet' href='../css/main.css?version=" + new Date() + "' type='text/css' />");
</script>
</head>
<body>
    <div id="header" class="header">
	    <!--<div class="languagepart">
	        <div class="languageshow">
	            <label id="laCurrentLanguage"></label>
	        </div>
            <div id="divLanguageChoose" class="languagechange"></div>  	
	    </div>-->
	    <span class="help"></span> 
        <span class="logo"></span>
        <span class="devicetype" id="devicetype"></span>
	    <div id="SoftwareEdition" class="edtioncolumn">	
            <div class="edition"></div>	
            <div class="edition"></div>	
        </div>
    </div>  
    <div id="nav" class="nav">
        <span class="menu" id="iMenu1" onclick="ChangeFrame('preview.asp',1)">
            <label id="laPreview" name="laPreview" class="mousepointer"></label>
        </span>
        <span class="menu" id="iMenu2" onclick="ChangeFrame('playback.asp',2)">
            <label id="laPlayback" name="laPlayback" class="mousepointer"></label>
        </span>
        <span class="menu" id="iMenu3" onclick="ChangeFrame('log.asp',3)">
            <label id="laLog" name="laLog" class="mousepointer"></label>
        </span>
        <span class="menu" id="iMenu4" onclick="ChangeFrame('paramconfig.asp',4)">
            <label id="laConfig" name="laConfig" class="mousepointer"></label>
        </span>
	    <span class="logout" onclick="GoAway()">
            <label id="laExit" name="laExit" class="mousepointer"></label>
        </span>
	    <span class="logoutimg" onclick="GoAway()">&nbsp;</span>	
	    <span class="riser">
	        <label>&nbsp;|&nbsp;</label>
	    </span>	
	    <span class="loginuser">
	        <label id="curruser"></label>
	    </span>
        <span class="loginuserimg">&nbsp;</span>		
    </div>	
    <div id="content" class="content"></div>
    <div class="footer">©Hikvision Digital Technology Co., Ltd. All Rights Reserved.</div>
    <div id="ConfigDivUpdateBlock" class="updateblock"></div>
    <div id="dvStringLenTest" class="stringLengthTest"></div>
    <div id="dvErrorTips" class="errortips"></div>
    <script type="text/javascript" src="../script/LAB.min.js"></script>
	<script>
		$LAB
		.script("../script/global_config.js?version=" + new Date()).wait(function () {
			$LAB
			.script("../script/jquery-1.7.1.min.js").wait()
			.script("../script/jquery.cookie.js").wait()
			.script("../script/Translator.js?version=" + global_config.web_version).wait()
			.script("../script/common.js?version=" + global_config.web_version).wait()
			.script("../script/main.js?version=" + global_config.web_version).wait(function () {
				initMain();
			});		
		});
	</script>
</body>
</html>