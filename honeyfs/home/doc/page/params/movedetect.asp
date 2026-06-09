<div class="subparamswhite">
    <span class="marginright10"><input name="IsUseMotion" class="checkbox" type="checkbox" id="IsUseMotion" onclick="EnableMoveDetect()"/>&nbsp;<label name="laUseMotion"></label></span>
    <span class="displaynone" id="divHighLight"><input class="checkbox" type="checkbox" id="chEnableHighLight"/>&nbsp;<label name="laHighLight"></label></span>
</div>
<div id="dvAreaSettings" class="mainparams margintop10"><label id="laVideoTabDivBtn" name="laVideoTabDivBtn"></label></div>
<div id="dvAdvancedvSettings" class="mainparams margintop10 displaynone"><span class="width128"><label name="laConfigMode"></label></span><span><select id="seMoveDetectMode" class="width156"><option value="normal" name="optNormalMode"></option><option value="expert" name="optAdvanceMode"></option></select></span></div>
<div class="margintop10">
    <div class="left">
        <div id="main_plugin" class="paramplugin"></div>
        <div class="margintop10">
            <div class="videocontrols">
        	    <input id='CoverStartMapbutton' class="button" name="CoverStartMapbutton" type="button" onclick="StartHuaCover()"/>
        	</div>
        	<div class="videocontrols">
        	    <input id='CoverTimebutton' class="button" name="CoverTimebutton" type="button" onclick="ClearMapCover('Motion')"/>
        	</div>
        	<div id="dvSwitchNormal">
                <div class="videocontrolslabel"><label id="laSensitivity" name="laSensitivity"></label></div>
                <div id="MoveSensitive" class="videocontrols"></div>
            </div>
        	<div class="clear"></div>
        </div>
    </div>
    <div class="left">
        <div id="dvSwitchDayNight" class="subparamswhite boldfont displaynone">
            <span class="width156"><label name="laSwitchDayNight"></label></span>
            <span><select id="seSwitchDayNight" class="imgselectwidth"><option value="off" name="laClose"/><option value="auto" name="optAutoSwitch"/><option value="schedule" name="optScheduleSwitch"/></select></span>
        </div>
        <div id="dvStartAndEndTime" class="margintop10 displaynone">
            <div id="dvMoveStartTime" class="subparamswhite">
                <span class="movefirstspan"><label name="laStartTime"></label></span>
                <span><input type="text" id="inStartTime" class="videoinputwidth" value="07:00:00" onclick="CreateTimePicker('inStartTime', null)"/></span>
            </div>
            <div id="dvMoveEndTime" class="subparamswhite">
                <span class="movefirstspan"><label name="laEndTime"></label></span>
                <span><input type="text" id="inEndTime" class="videoinputwidth" value="18:00:00" onclick="CreateTimePicker('inEndTime', null)"/></span>
            </div>
        </div>
        <div id="dvMoveDetectNo" class="subparamswhite margintop10 boldfont displaynone">
            <span class="width156"><label name="laArea"></label></span>
            <span><select id="seMoveDetectNo" class="imgselectwidth"><option value="1" selected="selected">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></span>
        </div>
        <div id="dvSwitchClose" class="displaynone">
            <div class="margintop10 subparamswhite">
                <span class="width85 left"><label name="laSensitivity"></label></span><span class="left"><div id="dvCloseMoveSensitive" class="slider width100"/></span>
            </div>
            <div class="margintop10 subparamswhite">
                <span class="width85 left"><label name="laProportionSize"></label></span><span class="left"><div id="dvCloseProportionSize" class="slider width100"/></span>
            </div>
        </div>
        <div id="dvSwitchDay" class="displaynone">
            <div class="subparamswhite boldfont"><label name="IrcutFilterTypeDay"/></div>
            <div class="margintop10 subparamswhite marginleft10">
                <span class="width85 left"><label name="laSensitivity"/></span><span class="left"><div id="dvDayMoveSensitive" class="slider width100"/></span>
            </div>
            <div class="margintop10 subparamswhite marginleft10">
                <span class="width85 left"><label name="laProportionSize"></label></span><span class="left"><div id="dvDayProportionSize" class="slider width100"/></span>
            </div>
        </div>
        <div id="dvSwitchNight" class="displaynone">
            <div class="subparamswhite boldfont"><label name="IrcutFilterTypeNight"/></div>
            <div class="margintop10 subparamswhite marginleft10">
                <span class="width85 left"><label name="laSensitivity"></label></span><span class="left"><div id="dvNightMoveSensitive" class="slider width100"/></span>
            </div>
            <div class="margintop10 subparamswhite marginleft10">
                <span class="width85 left"><label name="laProportionSize"></label></span><span class="left"><div id="dvNightProportionSize" class="slider width100"/></span>
            </div>
        </div>
    </div>
    <div class="clear"></div>
</div>
<div class="mainparams margintop26">
    <label name="laTimeTabDivBtn" id="laTimeTabDivBtn"></label>
</div>
<div class="margintop10">
    <div id="divScheduleEditBtn" class="schedulebtn">
	    <input id="ScheduleEditBtn" name="laEdit" type="button" class="savebtn" onclick="EditSchedule()"/>
	</div>
	<div id="divEventCanvas" class="schedulecanvas">
        <canvas id="ScheduleCanvas" width="520" height="285"></canvas>
    </div>
</div>
<div class="mainparams margintop26">
    <label id="laLinkageTabDivBtn" name="laLinkageTabDivBtn"></label>
</div>	
<div class="margintop10">
    <table id="tableEventLinkage" class="linkagetable" cellpadding="0" cellspacing="0">
	    <tr class="linkagetitle">
		    <td class="paddingleft5 borderc0c0c0"><label id="laNormalLink" name="laNormalLink"></label></td>
		    <td class="paddingleft5 borderc0c0c0"><label id="laOtherLink" name="laOtherLink"></label></td>
		</tr>
		<tr>
		    <td valign="top" class="borderc0c0c0">
		        <table>
			        <tr>
			            <td class="height25 paddingleft5">
				            <input name="MoveSoundAlarm" class="checkbox" type="checkbox" id="MoveSoundAlarm"/>&nbsp;
				            <label id="laSoundAlarm" name="laSoundAlarm"></label>
				        </td>
			        </tr>
			        <tr>
			            <td class="height25 paddingleft5">
				            <input class="checkbox" name="MoveUpload" type="checkbox" id="MoveUpload"/>&nbsp;
				            <label id="laUpload" name="laUpload"></label>
				        </td>
			        </tr>
			        <tr>
			            <td class="height25 paddingleft5">
				            <input class="checkbox" name="MoveEmail" type="checkbox" id="MoveEmail"/>&nbsp;
				            <label id="laEmail" name="laEmail"></label>
				        </td>
			        </tr>
			        <tr>
			            <td class="height25 paddingleft5">
				            <input class="checkbox" name="MoveFTP" type="checkbox" id="MoveFTP"/>&nbsp;
				            <label name="laUpdateToFTP">FTP</label>
				        </td>
			        </tr>
			        <tr>
			            <td class="height25 paddingleft5">
				            <input class="checkbox" name="TriggerRecordCheckbox" id="TriggerRecordCheckboxChan1" type="checkbox"/>&nbsp;
				            <label id="laRecordLinkage" name="laTrigglerecord"></label>
						</td>
			        </tr>
			    </table>
		    </td>
		    <td valign="top" class="borderc0c0c0">
		        <table>
			        <tr>
			            <td class="height25 paddingleft5">
                            <label name="laLinkageAlarmOutput"></label>
				            <input name="SelectAllAlarmOutputBox" class="checkbox" type="checkbox" id="SelectAllAlarmOutputBox"  onclick="SelectAllAlarmOutputToLinkage()"/>&nbsp;
				            <label id="laSelectAll" name="laSelectAll"></label>
				        </td>
			        </tr>
			        <tr>
			            <td class="height25 paddingleft5">
				            <span id="DisPlayLinkageList"></span>
				        </td>
			        </tr>
			    </table>
		    </td>
		</tr>
	</table>
</div>
<div id="TimeScheduleEdit" class="displaynone"></div>	

