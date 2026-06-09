<div id="dvDefocusDetect">
	<div class="subparamswhite">
	  <span class="help" onclick="showHelp('DefocusDetect')"></span>
      <span><input type="checkbox" id="EnableDefocusDetect" class="checkbox">&nbsp;<label name="laEnableDefocusDetect"></label></span>
	</div>
	<div class="subparamsgray">
		<span class="firstspan left"><label name="laSensitivity"></label></span>
		<span class="left">
			<div id="dvDefocusDetectSen" class="slider inputwidth"></div>
		</span>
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
								<input class="checkbox" type="checkbox" id="chFoucs"/>&nbsp;
								<label id="laEmail" name="laFocus"></label>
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
</div>
