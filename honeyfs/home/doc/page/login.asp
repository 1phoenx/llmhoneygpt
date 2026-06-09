<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html>
<head>
<title></title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta http-equiv="pragma" content="no-cache">
<meta http-equiv="cache-control" content="no-cache, must-revalidate">
<meta http-equiv="expires" content="0">
<script>
	document.write("<link rel='stylesheet' href='../css/base.css?version=" + new Date() + "' type='text/css' />");
	document.write("<link rel='stylesheet' href='../css/login.css?version=" + new Date() + "' type='text/css' />");	
</script>
</head>
<body>
<div class="container">
    <div class="loginpart">
        <div class="loginleft">
	    <div class="logo"></div>
	    </div>
        <div class="loginright">
	        <div class="languagepart">
	            <div class="languageshow"><label id="laCurrentLanguage"></label></div>
	            <div class="languagechange" id="divLanguageChoose"></div>
	        </div>
	        <div class="loginbar">
	            <div><label name="lausername" class="loginlabel"></label><input name="UserName" id='UserName' class="logininputwidth" type="text" maxlength="32" /></div>
                <div><label name="lapassword" class="loginlabel"></label><input name="Password" id="Password" class="logininputwidth" type="Password" maxlength="16" /></div>
	            <div class="loginbtn" onclick="DoLogin()" onmouseover="this.className = 'loginbtnon'" onmouseout="this.className = 'loginbtn'"><label name="lalogin" class="mousepointer"></label></div>
                <div class="anonymous" id="divAnonymous"><input id="chAnonymous" type="checkbox" class="checkbox"/>&nbsp;<label class="loginlabel" name="laAnonymous"></label></div>
	        </div>
	    </div>	
    </div>
    <div class="footer">©Hikvision Digital Technology Co., Ltd. All Rights Reserved.</div>
</div>
<script type="text/javascript" src="../script/LAB.min.js"></script>
<script>
	$LAB
	.script("../script/global_config.js?version=" + new Date()).wait(function () {
		$LAB
		.script("../script/jquery-1.7.1.min.js").wait()
		.script("../script/jquery.cookie.js").wait()
		.script("../script/Translator.js?version=" + global_config.web_version).wait()
		.script("../script/common.js?version=" + global_config.web_version).wait()
		.script("../script/login.js?version=" + global_config.web_version).wait(function () {
			InitLogin();
		});		
	});
</script>
</body>
</html>
