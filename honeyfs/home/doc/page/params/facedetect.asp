<div id="dvFaceDetect" class="margintop10">
    <!--<div class="mainparams">
	  <label name="aFaceDetection"></label>
	</div>-->
	<div class="subparamswhite">
	  <span class="help" style="display:none;" onclick="showHelp('FaceDetect')"></span>
      <span><input type="checkbox" id="inEnableFaceDetect" class="checkbox verticalmiddle">&nbsp;<label name="laEnableFaceDetect"></label></span>
	</div>
    <div class="subparamswhite">
	  <span><input type="checkbox" id="chEnableHighLight" class="checkbox verticalmiddle">&nbsp;<label name="laFaceHighLight"></label>
	  </span>
	</div>
	<div class="subparamsgray">
	  <span class="firstspan left"><label name="laSensitivity"></label></span>
      <span class="left">
        <div id="dvFaceDetectSen" class="slider inputwidth"></div>
	  </span>		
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
	<div id="dvEventLinkage" class="margintop10">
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
                      <input name="InUpload" class="checkbox" type="checkbox" id="InUpload"/>&nbsp;
                      <label id="laUpload" name="laUpload"></label>
                  </td>
              </tr>
              <tr>
                  <td class="height25 paddingleft5">
                      <input name="InEmail" class="checkbox" type="checkbox" id="InEmail"/>&nbsp;
                      <label id="laEmail" name="laEmail"></label>
                  </td>
              </tr>
              <tr>
                  <td class="height25 paddingleft5">
                      <input class="checkbox" name="InFTP" type="checkbox" id="InFTP"/>&nbsp;
                      <label name="laUpdateToFTP">FTP</label>
                  </td>
              </tr>
              <tr>
				  <td class="height25 paddingleft5">
					  <input class="checkbox" name="TriggerRecordCheckbox" id="inRecord" type="checkbox"/>&nbsp;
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
					<input class="checkbox" type="checkbox" id="SelectAllAlarmOutputBox" name="SelectAllAlarmOutputBox" onclick="SelectAllAlarmOutputToLinkage()"/>&nbsp;
					<label name="laSelectAll"></label>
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
