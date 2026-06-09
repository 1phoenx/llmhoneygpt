<div id="dvSceneChange" class="margintop10">
	<div class="subparamswhite">
        <span class="help" onclick="showHelp('SceneChange')"></span>
        <span><input type="checkbox" id="inEnableSceneChange" class="checkbox verticalmiddle">&nbsp;<label name="laEnableSceneChange"></label></span>
	</div>
	<div class="subparamsgray">
        <span class="firstspan left"><label name="laSensitivity"></label></span>
        <span class="left">
            <div id="dvSceneChangeSen" class="slider inputwidth"></div>
        </span>		
	</div>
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
                                <input name="InSoundAlarm" class="checkbox" type="checkbox" id="InSoundAlarm"/>&nbsp;
                                <label id="laSoundAlarm" name="laSoundAlarm"></label>
                            </td>
                        </tr>
                        <tr>
                            <td class="height25 paddingleft5">
                                <input class="checkbox" name="InUpload" type="checkbox" id="InUpload"/>&nbsp;
                                <label id="laUpload" name="laUpload"></label>
                            </td>
                        </tr>
                        <tr>
                            <td class="height25 paddingleft5">
                                <input class="checkbox" name="InEmail" type="checkbox" id="InEmail"/>&nbsp;
                                <label id="laEmail" name="laEmail"></label>
                            </td>
                        </tr>
                        <tr>
                        <td class="height25 paddingleft5">
                                <input class="checkbox" name="InFTP" type="checkbox" id="InFTP"/>&nbsp;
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
</div>
