<div id="dvFieldDetect">
	<div class="subparamswhite">
	  <span class="help" onclick="showHelp('FieldDetect')"></span>
      <span class="marginright10"><input type="checkbox" id="EnableFieldDetect" class="checkbox" onclick="EnableFieldDect()">&nbsp;<label name="laEnableFieldDetect"></label></span>
      <span class="displaynone" id="spDualVca"><input class="checkbox" type="checkbox" id="chEnableDualVca"/>&nbsp;<label name="laDualVca"></label></span>
	</div>
    <!--绘多边形区域start-->
    <div class="mainparams margintop10">
    	<label id="laVideoTabDivBtn" name="laVideoTabDivBtn"></label>
    </div>
    <div class="margintop10"><div id="main_plugin" class="paramplugin"></div></div>
    <div class="margintop10">
    <div class="videocontrols">
	    <input id='CoverStartMapbutton' class="button" name="CoverStartMapbutton" type="button" onclick="StartDrawAreaFun()"/>
	</div>
	<div class="videocontrols">
	    <input id='CleanPreset' class="button" name="CleanPreset" type="button" onclick="ClearAreaFun(true)"/>
	</div>
	<div class="clear"></div>
</div>
    
    <div class="subparamswhite margintop10">
      <span class="detectfirstspanEx"><label id="laAreaDirect" name="laAreaDirect"></label></span>
      <span>
        <select name="seAreaIndex" id="seAreaIndex" class="detectselect" onchange="ChangeDrawArea()"></select>
      </span>
	</div>
    <div class="subparamsgray">
	  <span class="detectfirstspanEx left"><label name="laTimeThreshold"></label></span>
      <span class="left" style="padding-left:3px;">
        <div id="dvTimeThreshold" class="slider detectsilderwidth"></div>
	  </span>		
	</div>
    <div class="subparamswhite">
	  <span class="detectfirstspanEx left"><label name="laSensitivity"></label></span>
      <span class="left" style="padding-left:3px;">
        <div id="dvFieldDetectSen" class="slider detectsilderwidth"></div>
	  </span>		
	</div>
    <div class="subparamsgray">
	  <span class="detectfirstspanEx left"><label name="laProportion"></label></span>
      <span class="left" style="padding-left:3px;">
        <div id="dvProportion" class="slider detectsilderwidth"></div>
	  </span>		
	</div>
    <!--绘多边形区域end-->    
    <!--时刻表start-->
    <div class="mainparams margintop26">
    	<label name="laTimeTabDivBtn" id="laTimeTabDivBtn"></label>
    </div>
    <div class="margintop10">
        <div id="divScheduleEditBtn" class="schedulebtn">
            <input id="ScheduleEditBtn" name="laEdit" type="button" class="savebtn" onclick="EditSchedule(fieldEditCallback)"/>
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
                                <label name="laUpdateToFTP"></label>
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
    <!--时刻表end-->	
</div>
