<div id="dvAudioDetect">
	<div class="mainparams margintop10">
    	<span class="help" onclick="showHelp('AudioDetect')"></span>
    	<span><label name="laAudioDetect"></label></span>
    </div>
    <div class="subparamswhite">
	  <span><input type="checkbox" id="inEnableAudioDetect" class="checkbox verticalmiddle" onclick="EnabledScheduleBtn()">&nbsp;<label name="laEnable"></label></span>
	</div>
    <div class="mainparams margintop10">
    	<label name="laSoundIntensity"></label>
    </div>
    <div class="subparamswhite">
	  <span><input type="checkbox" id="chEnableSoundIntensity" class="checkbox verticalmiddle" onclick="EnabledScheduleBtn()">&nbsp;<label name="laEnable"></label>
	  </span>
	</div>
	<div class="subparamsgray">
	  <span class="firstspan left"><label name="laSensitivity"></label></span>
      <span class="left" style="padding-left:3px;">
        <div id="dvAudioDetectSen" class="slider inputwidth"></div>
	  </span>		
	</div>
    <div class="subparamswhite">
        <span class="firstspan left"><label id="laIntensityValue" name="laIntensityValue"></label></span>
        <span class="left" style="padding-left:3px;">
            <div id="dvIntensitySilder" class="slider inputwidth"/>
        </span>
    </div>
    <!--波动绘制框start-->
    <div class="waveShowBox">
        <div id="divAudioContainer" class="AudioContainer">
            <div id="divAudioShowBox"  class="AudioShowBox"></div>
    	</div>
        <div id="divJudgeLine" class="JudgeLine"></div>
    </div><!--波动绘制框end-->
	<!--时刻表-->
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
                        <td class="height25 paddingleft5 displaynone">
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
