<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
<title></title>
<style type="text/css">
* {margin:0;padding:0;font-size:16px;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:none;}
.ui {
	list-style-position:inside;
}
.li {
	margin:10px 0px 10px 45px;
}
.lili {
	margin:10px 0px 10px 65px;
}
.p {
	text-indent:2em;
}
.displaynone {
	display:none;
}
.content {
	padding:10px 10px 10px 10px;
}
body {
	overflow:auto;
}
</style>
<script type="text/javascript">
function initHelp() {
	var szType = "FaceDetect";
	var szLanguage = "en";
	var szUrl = decodeURI(document.URL);
	var iTypeIndex = szUrl.indexOf("&type=");
	var iLanIndex = szUrl.indexOf("&language=");
	if (iTypeIndex != -1 && iLanIndex != -1) {
		if (iLanIndex != -1) {
			szType = szUrl.substring(iTypeIndex + 6, iLanIndex);
			szLanguage = szUrl.substring(iLanIndex + 10, szUrl.length);
		} else {
			szType = szUrl.substring(iTypeIndex + 6, szUrl.length);
			szLanguage = "en";
		}
	}
	//目前只支持中英文
	if (szLanguage !== "zh") {
		szLanguage = "en";
	}
	
	$("#dv"+szType+"Help").show().children("div[name='"+szLanguage+"']").show();
	var iHeight = $("#dvHelp").outerHeight(true)+85;
	window.resizeTo(500, iHeight);
	setTimeout(function () {
		var iWidth = 500;
		var iOtherHeight = 85;
		var iHeight = $("#dvHelp").outerHeight(true)+iOtherHeight;
		window.resizeTo(iWidth, iHeight);
	}, 100);
}
</script>
</head>

<body>
    <div id="dvHelp" class="content">
    	<div id="dvFaceDetectHelp" class="displaynone">
            <div name="zh" class="displaynone">
            	<p class="p">人脸侦测功能用于侦测视频中是否有人脸出现，并根据判断结果联动。</p>
                <ui class="ui">
                	<li class="li">勾选&ldquo;启用人脸侦测&rdquo;选项后，当摄像机视频中侦测到人脸后，将生成报警信息。</li>
                    <li class="li">勾选&ldquo;启用动态分析&rdquo;选项后，视频画面上将以绿框显示摄像机当前侦测到的人脸。</li>
                    <li class="li">灵敏度等级1-5  级来调节对人脸侦测的灵敏度，等级越低误报率越低，等级越高漏报率越低。</li>
                    <li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;、&ldquo;上传FTP&rdquo;。</li>
                    <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
                </ui>
            </div>
            <div name="en" class="displaynone">
                <ui class="ui">
                    <p class="p">If you enable the face detection, once a face appears in the surveillance area, it will be detected and the linkage method will be triggered by the detection. </p>
                    <li class="li">Check the <strong>Enable  Face Detection</strong> checkbox to enable the function.</li>
                    <li class="li">Check the <strong>Enable Dynamic Analysis for Face Detection</strong> checkbox if you want the detected face get marked with green rectangle in the live view.</li>
                    <li class="li">Configure the <strong>Sensitivity</strong> of face detection. Set the sensitivity higher will decrease the false alarm rate.</li>
                    <li class="li">Choose to linkage method as <strong>Notify Surveillance Center</strong>, <strong>Send Email</strong>, or <strong>Upload to FTP</strong>, and multi-selection is supported.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings.</li>
                </ui>
            </div>
        </div>
		<div id="dvAudioDetectHelp" class="displaynone">
            <div name="zh" class="displaynone">
            	<p class="p">音频输入异常功能可用于侦测音频输入发生异常如静音、杂音、电流音等情况时，设备可联动报警。</p>
                <p class="p">声强突变侦测功能可用于侦测输入音频源强度是否有突变，并根据判断结果联动报警。</p>
                <ui class="ui">
                	<li class="li">【灵敏度】1-100  级可调，该数值越小，则输入声音强度变化超过持续环境音量更多才能被判断为音频异常，用户需要根据实际环境测试调节。</li>
                    <li class="li">【声音强度阀值】1-100  级可调，用于设置过滤的环境声音强度，如果环境噪音越大，则该值需要设置的越高，用户需要根据实际环境测试调节。</li>
                    <li class="li">布防时间：单击【编辑】可以按照的不同时间段进行布行按防时间设置。</li>
                    <li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;、&ldquo;录像联动&rdquo;。&ldquo;其他联动&rdquo;可以选择对应的报警输出通道。</li>
                    <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
                </ui>
            </div>
            <div name="en" class="displaynone">
                <ui class="ui">
                    <p class="p">Audio exception detection detects the abnormal  sounds, including the sudden silence, the environment noise, and the current noise, etc.</p>
                    <li class="li">Enabling the <strong>Sudden Change of Sound Intensity</strong> can detects the change of the  sound volume and source in the environment.</li>
                    <li class="li"><strong>Sensitivity:</strong> Range [1-100], the smaller the value the more severe the sound change will trigger the detection.</li>
                    <li class="li"><strong>Sound  Intensity Threshold</strong>: Range [1-100], it can  filter the sound in the environment, the louder the environment sound, the  higher the value should be. You can adjust it according to the actual environment.</li>
                    <li class="li"><strong>Arming Schedule</strong> sets the time period you want the function to work. And Click <strong>Edit</strong> button to set the arming schedule.</li>
                    <li class="li">Choose the linkage method as<strong> Notify Surveillance Center</strong>, <strong>Send Email</strong>,<strong> Upload to FTP </strong>,<strong> Trigger  Channel </strong>or trigger the<strong> Alarm Output</strong>, and multi-selection is supported.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings.</li>
                </ui>
			</div>
        </div>
        <div id="dvLineDetectHelp" class="displaynone">
        	<div name="zh" class="displaynone">
            	<p class="p">越界侦测功能可侦测视频中是否有物体跨越设置的警戒面，根据判断结果联动报警。</p>
            	<ui class="ui">
    	    	  <li class="li">勾选&ldquo;启用越界侦测&rdquo;选项后可以使用该功能。</li>
   	    	    	<li class="li">勾选&ldquo;启用支持智能后检索&rdquo;选项后，在越界侦测启用的前提下，摄像机数据流中将包含目标运动信息，后端或平台可根据该信息，对数据流重新设置智能规则，进行二次分析检索；本项配置默认关闭，开启后将会使数据流增大。</li>
               	  <li class="li">单击【绘制区域】按钮，画面中会自动出现1条带有箭头的线段，箭头方向由参数中设置的方向确定，可以选中其中的一个端点拖动控制警戒面在画面中的位置，即完成一个警戒面的绘制。单击【清除】可清除当前警戒面。</li>
                    <li class="li">【警戒面】共有4 条可选，选择不同区域数字编号可分别设置。</li>
                    <li class="li">【方向】有A&lt;-&gt;B、A-&gt;B、B-&gt;A三种可选，分别指示物体穿越警戒面的触发报警的方向。</li>
                    <li class="li">【灵敏度】1-100等级可选，用于设置控制目标物体的大小，灵敏度越高时越小的物体越容易被判定为目标物体，灵敏度越低时较大物体才会被判定为目标物体，默认值为50。</li>
                    <li class="li">布防时间：单击【编辑】可以进行布防时间设置。</li>
<li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;、&ldquo;上传FTP&rdquo;、&ldquo;录像联动&rdquo;。&ldquo;其他联动&rdquo;可以选择对应的报警输出通道。</li>
                    <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
                </ui>
            </div>
            <div name="en" class="displaynone">
            	<ui class="ui">
                    <p class="p">The traversing virtual plane function detects whether there is an object going across the pre-defined virtual plane. And a series of linkage method will be triggered if any object is detected.</p>
                    <li class="li">Check the <strong>Enable Traversing Virtual Plane Detection</strong> checkbox.</li>
                    <li class="li">(Optional)Check <strong>Dual-VCA</strong> checkbox to enable the intelligent analysis in the data flow. It enables the  record files retrieval by both the front-end devices and the back-end devices.</li>
                  <li class="li">Click the <strong>Draw Area</strong>, and a virtual plane will show on the image.</li>
                    <li class="li">You can click on the virtual plane to move it on  the image to the desired position.</li>
                    <p class="li">The two arrows show the direction rule of the virtual plane.</p>
                    <li class="lili">When you choose the direction as <strong>A<->B</strong>, only the arrow on the B side shows;  when an object going across the plane with both direction can be detected and  alarms are triggered.</li>
                    <li class="lili">When you choose the direction as <strong>A->B</strong>, only the object crossing the virtual  plane in from the A side to the B side can be detected.</li>
                    <li class="lili">When you choose the direction as <strong>B->A</strong>, only the object crossing the virtual  plane in from the B side to the A side can be detected.</li>
                    <li class="li">Choose another virtual plane on the dropdown  list to configure.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings.</li>
                </ui>
            </div>
        </div>
    	<div id="dvFieldDetectHelp" class="displaynone">
        	<div name="zh" class="displaynone">
           	  <p class="p">区域入侵侦测功能可侦测视频中是否有物体入侵设置的禁区，根据判断结果联动报警。</p>
            	<ui class="ui">
       	      		<li class="li">勾选&ldquo;启用区域入侵侦测&rdquo;选项后可以使用该功能。</li>
       	      		<li class="li">勾选&ldquo;启用支持智能后检索&rdquo;选项后，在越界侦测启用的前提下，摄像机数据流中将包含目标运动信息，后端或平台可根据该信息，对数据流重新设置智能规则，进行二次分析检索；本项配置默认关闭，开启后将会使数据流增大。</li>
               	  <li class="li">单击【绘制区域】按钮，然后在画面中依次单击鼠标左键绘制四边形警戒区的四个端点，最后选中初始顶点闭合或者点击鼠标右键自动闭合，首尾相连，即完成一个区域的绘制。单击【清除】可清除当前警戒区域已绘制的所有警戒区。</li>
                    <li class="li">【警戒区域】共有4 组可选，选择不同区域数字编号可分别设置。</li>
                    <li class="li">【时间阀值】0-10秒 可设置，表示目标进入警戒区域持续停留该时间后产生报警。例如设置为0，即目标入侵区域后立即触发报警。</li>
                    <li class="li">【灵敏度】1-100等级可选，用于设置控制目标物体的大小，灵敏度越高时越小的物体越容易被判定为入侵物体，灵敏度越低时较大物体才会被判定为入侵物体。</li>
                    <li class="li">【占比】1-100 可选，表示目标物体所侵入警戒区域面积占警戒区域大小达到设定百分比时，摄像机就会认定发生了区域入侵。</li>
                    <li class="li">布防时间：单击【编辑】可以进行布防时间设置。</li>
                    <li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;、&ldquo;上传FTP&rdquo;、&ldquo;录像联动&rdquo;。&ldquo;其他联动&rdquo;可以选择对应的报警输出通道。</li>
                    <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
                </ui>
            </div>
            <div name="en" class="displaynone">
                <ui class="ui">
                    <p class="p">Intrusion detection detects if there is any object entering the configured surveillance area, and once the area is been entered, the configured linkage method will be triggered.</p>
                    <li class="li">Check the <strong>Enable Intrusion Detection</strong> checkbox.</li>
                    <li class="li">(Optional)Check <strong>Dual-VCA</strong> checkbox to enable the intelligent analysis in the data flow. It enables the  record files retrieval by both the front-end devices and the back-end devices.</li>
                    <li class="li">Click <strong>Draw Area</strong>, and specify  four points, and then connect the first point with the fourth point to loop a  defense area. Four areas at most are supported.</li>
<li class="li">Click <strong>Clear</strong> to clear the areas you drawn.</li>
                    <p class="p">The each defense area parameters can be set separately.</p>
                    <li class="li">Choose the <strong>region</strong> to be configured.</li>
                    <li class="lili"><strong>Threshold:</strong> Range [0-10s], the threshold for the time of the object loitering in the region. If you set the value as 0, alarm is triggered immediately after the  object entering the region.</li>
                    <li class="lili"><strong>Sensitivity: </strong>Range [1-100]. The value of the sensitivity defines  the size of the object which can trigger the alarm, when the sensitivity is high, a very small object can trigger the alarm.<strong> </strong></li>
                    <li class="lili"><strong>Percentage: </strong>Range [1-100]. Percentage defines the ratio of the in-region part of the object which can trigger the alarm. For example, when you set the percentage as 50, half of the object entering the region will trigger  the alarm.</li>
                    <li class="li"><strong>Arming Schedule </strong>sets the time period you want the function to work. And<strong> </strong>Click <strong>Edit</strong> button to set the arming schedule.</li>
                    <li class="li">Choose to linkage method as <strong>Notify  Surveillance Center</strong>,<strong> Send Email</strong>, <strong>Upload to FTP</strong>, <strong>Trigger Channel</strong> or trigger the <strong>Alarm  Output</strong>, and multi-selection is supported.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings.</li>
                </ui>
            </div>
        </div>
        <div id="dvDefocusDetectHelp" class="displaynone">
        	<div name="zh" class="displaynone">
            	<p class="p">虚焦侦测功能可用于侦测视频是否有因镜头成像变虚而导致画面模糊， 根据判断结果联动报警。</p>
                <ui class="ui">
           	    <li class="li">勾选&ldquo;启用虚焦侦测&rdquo;选项即启用该功能。</li>
                <li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;和&ldquo;聚焦&rdquo;。&ldquo;其他联动&rdquo;可以选择对应的报警输出通道。</li>
                <li class="li">带有ABF功能或部分自带电动镜头机型才有“聚焦”联动选项可选。启用虚焦侦测联动聚焦功能时，摄像机检测到虚焦后自动重新聚焦。</li>
                <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
            	</ui>
      		</div>
            <div name="en" class="displaynone">
                <ui class="ui">
                    <p class="p">The image blur caused by defocus can be detected and a series of linkage method can be triggered.</p>
                    <li class="li">Check the <strong>Enable  Defocus Detection</strong> checkbox.</li>
                    <li class="li">Choose  the linkage method as <strong>Notify Surveillance Center</strong>, <strong>Send Email</strong>, <strong>Focus</strong>, or trigger the <strong>Alarm Output</strong>, and multi-selection is supported.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings. </li>
                </ui>
            </div>
        </div>
		<div id="dvSceneChangeHelp" class="displaynone">
            <div name="zh" class="displaynone">
                <p class="p">场景变更侦测可用于侦测拍摄的视频场景是否因外界因素发生变化，例如人为转动摄像机角度改变了摄像机拍摄场景，摄像机可根据判断结果联动报警。</p>
                <ui class="ui">
                <li class="li">勾选&ldquo;启用场景变更侦测&rdquo;即可启用该功能。</li>
                    <li class="li">【灵敏度】1-100等级可选，用于控制场景变更侦测的灵敏度，当设置越高的灵敏度则发生变化的场景比例越少时，就会认定发生了场景变更事件，反之亦然，默认值为50。</li>
                    <li class="li">布防时间：单击【编辑】可以进行布防时间设置。</li>
                    <li class="li">常规联动可以选择&ldquo;上传中心&rdquo;、&ldquo;邮件联动&rdquo;、&ldquo;录像联动&rdquo;。&ldquo;其他联动&rdquo;可以选择对应的报警输出通道。</li>
                    <li class="li">相关参数修改后，需单击【保存】按键来保存相关设置。</li>
                </ui>
            </div>
            <div name="en" class="displaynone">
                <ui class="ui">
                    <p class="p">Scene change detection detects the change of surveillance environment affected by the external factors; such as the intentional rotation of the camera, etc.</p>
                    <li class="li">Check the <strong>Enable  Scene Change Detection</strong> checkbox.</li>
                    <li class="li"><strong>Sensitivity</strong>: Range [1-100]. For example, set  the sensitivity value as 50 and then the detection is triggered when the area  of the changed scene is 50 of the original area. </li>
      				<li class="li"><strong>Arming Schedule </strong>sets the time period you want the function to work. And<strong> </strong>click <strong>Edit</strong> button to set the arming schedule.</li>
                    <li class="li">Choose to trigger alarm actions as <strong>Notify Surveillance Center</strong>, <strong>Send Email</strong>, or trigger the <strong>Alarm Output</strong>, and multi-selection is supported.</li>
                    <li class="li">Click <strong>Save</strong> to save the settings. </li>
                </ui>
            </div>
        </div>
    </div>
    <script type="text/javascript" src="../script/LAB.min.js"></script>
	<script>
		$LAB
		.script("../script/jquery-1.7.1.min.js").wait(function () {
			initHelp();
		});
	</script>
</body>
</html>
