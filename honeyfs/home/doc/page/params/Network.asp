<ul id="tabNetwork" class="tabs">
	<li><a href="javascript:ia(IpConfig).update();">TCP/IP</a></li>
	<li><a id="aPortConfig" name="gePort" href="javascript:ia(PortConfig).update();"></a></li>
	<li><a href="javascript:ia(DDNS).update();">DDNS</a></li>
	<li><a href="javascript:ia(PPPoE).update();">PPPoE</a></li>
	<li><a href="javascript:ia(SNMP).update();">SNMP</a></li>
	<li><a href="javascript:ia(P8021x).update();">802.1X</a></li>
	<li><a href="javascript:ia(QoS).update();">QoS</a></li>
    <li><a href="javascript:ia(FTP).update();">FTP</a></li>
    <li><a href="javascript:ia(WIFI).update();">Wi-Fi</a></li>
    <li><a href="javascript:ia(UPNP).update();">UPnP™</a></li>
    <li><a href="javascript:ia(Cfg3G).update();">3G</a></li>
    <li><a id="aEmail" name="aEmail" href="javascript:ia(Email).update();"></a></li>
    <li><a href="javascript:ia(NAT).update();" name="tree30293"></a></li>
    <li><a href="javascript:ia(Cfg28181).update();">28181</a></li>
    <li><a href="javascript:ia(EZVIZ).update();" name="aEzvizCloud">ezviz cloud</a></li>
</ul>
<div id="divNetwork" class="panes panewidth">
    <div id="divIpConfig" class="pane">
        <div>
	        <div class="mainparams"><label id="laNetCardConfig" name="laNetCardConfig"></label></div>
            <div id="dvSelectNetCard" class="displaynone">
                <span class="firstspan"><label name="laSelectNetCard"></label></span>
                <span>
		            <select id="NetworkNo" class="inputwidth" onchange="GetNetBasicInfo(this.value)">
                        <option value="1">lan</option>
                        <option value="2">wlan</option>
                    </select>
		        </span>
            </div>
	        <div id="dvNetworkType">
	            <span class="firstspan"><label id="laNetworkType" name="laNetworkType"></label></span>
		        <span>
		            <select id="NetworkType" class="selectwidth">
			            <option value="1" id="NetworkTypeOpt1" name="NetworkTypeOpt1"></option>
			            <option value="2" id="NetworkTypeOpt2" name="NetworkTypeOpt2"></option>
			            <option value="3" id="NetworkTypeOpt3" name="NetworkTypeOpt3"></option>
			            <option value="4" id="NetworkTypeOpt4" name="NetworkTypeOpt4"></option>
			            <option value="5" id="NetworkTypeOpt5" name="NetworkTypeOpt5"></option>
		            </select>
		        </span>
	        </div>
            <div id="dvIPv4Settings">
                <div>
                    <span>
                        <input class="checkbox" type="checkbox" id="IsUseDHCP" onclick="CheckIsDhcp()">&nbsp;
                        <label id="laDHCP" name="laDHCP"></label>
                    </span>
                </div>
                <div>
                    <span class="firstspan"><label id="laDeviceIpAdd" name="laDeviceIpAdd"></label></span>
                    <span>
                        <input type="text" id="ipAddress" class="inputwidth" onblur="CheckDIPadd(this.value,'ServerIPtips','laIpAddress')" onkeydown="CheckKeyDown(event)" maxlength="16" />
                    </span>
                    <span><input type="button" class="button" name="Test" onclick="testIP()" /></span>
                    <span id="ServerIPtips"></span>
                </div>
                <div>
                    <span class="firstspan"><label id="laSubNetMask" name="laSubNetMask"></label></span>
                    <span>
                        <input type="text" id="subnetMask" class="inputwidth" onblur="CheckMaskIP(this.value,'ServerMaskIPtips','jsMaskAdd')" onkeydown="CheckKeyDown(event)" maxlength="16" />
                    </span>
                    <span id="ServerMaskIPtips"></span>
                </div>
                <div>
                    <span class="firstspan"><label id="laDefaultGateWay" name="laDefaultGateWay"></label></span>
                    <span><input type="text" id="DefaultGateway" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="16" /></span>
                    <span id="ServerGateWayIPtips"></span>
                </div>
            </div>
            <div id="dvIPv6Settings">
            	<div>
                    <span class="firstspan"><label name="laIPv6Mode"></label></span>
                    <span>
                        <select id="seIPv6Mode" class="selectwidth">
                        	<option name="aModeManual" value="manual"></option>
                            <option name="laDHCP" value="dhcp"></option>
                            <option name="RouterOpt" value="ra"></option>
                        </select>
                    </span>
                    <span><input id="btnViewRoute" class="wbutton" type="button" name="ViewRouterAd" value="" onclick="$('#dvRouteAdListWnd').modal();"/></span>
                </div>
                <div>
                    <span class="firstspan"><label name="laDeviceIpV6Add"></label></span>
                    <span>
                        <input type="text" id="ipv6Address" class="inputwidth" onblur="" onkeydown="CheckKeyDown(event)" maxlength="64" onkeyup="CheckInput(event)"/>
                    </span>
                    <span id="ServerIPv6tips"></span>
                </div>
                <div>
                    <span class="firstspan"><label name="laV6SubNetMask"></label></span>
                    <span>
                        <input type="text" id="teV6SubnetMask" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="3" onkeyup="CheckInput(event)" />
                    </span>
                    <span id="ServerV6MaskIPtips"></span>
                </div>
                <div>
                    <span class="firstspan"><label name="laDefaultV6GateWay"></label></span>
                    <span><input type="text" id="DefaultV6Gateway" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="64" onkeyup="CheckInput(event)"/></span>
                    <span id="ServerV6GateWayIPtips"></span>
                </div>
            </div>
	        <div id="dvMacAddress">
	            <span class="firstspan"><label id="laMacAddress" name="laMacAddress"></label></span>
		        <span><input type="text" id="MacAddress" class="inputwidth" maxlength="16" disabled="disabled"/></span>
		        <span id="ServerMacAddresstips"></span>
	        </div>
	        <div id="9000MTU">
	            <span class="firstspan ie6bug1">MTU</span>
		        <span>
		            <input id="MTU" type="text" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'MTUtips','jsMtuParam',g_iMTUMin,g_iMTUMax)" onkeydown="CheckKeyDown(event)" maxlength="4" />
		        </span>
		        <span id="MTUtips"></span>
	        </div>
	        <div id="dvMulticast" class="displaynone">
                <span class="firstspan"><label name="laMulticast"></label></span>
                <span>
		            <input type="text" id="Multicast" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="40" value="0.0.0.0" />
		        </span>
                <span id="Multicasttips"></span>
            </div>
        </div>
        <div>
	        <div class="mainparams margintop26">
	            <span><label id="laDNSServerConfig" name="laDNSServerConfig"></label></span>
	        </div>
	        <div class="subparamswhite">
	            <span class="firstspan"><label id="laPrimaryDNS" name="laPrimaryDNS"></label></span>
		        <span>
		            <input type="text" id="PrimaryDNS" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="40" />
		        </span>
		        <span id="DNSServerIPtips"></span>
	        </div>
	        <div class="subparamsgray" id="dvDNSServer2">
	            <span class="firstspan"><label name="laDNSServer2IP"></label></span>
		        <span>
		            <input id="DNSServer2IP" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="40" />
		        </span>
		        <span id="DNSServer2IPtips"></span>
	        </div>
        </div>	
    </div>
    <div id="divPortConfiguration" class="pane">
        <div id="divHttpPort" class="subparamswhite displaynone">
	        <span class="firstspan"><label id="laHttpPort" name="laHttpPort"></label></span>
	        <span>
			    <input id="inputHttpPort" type="text" class="inputwidth" value="80" onblur="CheackServerIDIntNum(this.value,'HttpPortTips','jsHttpPortParam',1,65535)" onkeydown="CheckKeyDown(event)" maxlength="5" />
			</span>
	        <span id="HttpPortTips"></span>
	    </div>
	    <div id="divRtspPort" class="subparamsgray displaynone">
	        <span class="firstspan"><label id="laRtspPort" name="laRtspPort"></label></span>
	        <span>
			    <input id="inputRtspPort" type="text" class="inputwidth" value="554" onblur="CheackServerIDIntNum(this.value,'RtspPortTips','jsRtspPortParam',1,65535)" onkeydown="CheckKeyDown(event)" maxlength="5" />
			</span>
	        <span id="RtspPortTips"></span>
	    </div>
	    <div id="divHttpsPort" class="subparamswhite displaynone">
	        <span class="firstspan"><label id="laHttpsPort" name="laHttpsPort"></label></span>
	        <span>
			    <input id="inputHttpsPort" type="text" class="inputwidth" value="443" onblur="CheackServerIDIntNum(this.value,'HttpsPortTips','jsHttpsPortParam',1,65535)" onkeydown="CheckKeyDown(event)" maxlength="5" />
			</span>
	        <span id="HttpsPortTips"></span>
	    </div>
        <div id="divSDKPort" class="subparamsgray displaynone">
	        <span class="firstspan"><label id="laSDKPort" name="laSDKPort"></label></span>
	        <span>
			    <input id="inputSDKPort" type="text" class="inputwidth" value="8000" onblur="CheackServerIDIntNum(this.value,'SDKPortTips','laSDKPort',2000,65535)" onkeydown="CheckKeyDown(event)" maxlength="5" />
			</span>
	        <span id="SDKPortTips"></span>
	    </div>
    </div>
    <div id="divDDNS" class="pane">
        <div class="subparamswhite">
            <span>
		        <input class="checkbox" type="checkbox" id="DDNSenabled" onclick="EnableDDNS()" />
		        <label id="laUseDDNS" name="laUseDDNS"></label>
		    </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laDDNSType" name="laDDNSType"></label></span>
		    <span>
		        <select id="provider" class="selectwidth" onchange="SelectDDNSType(this.value)">
                    <option value="IPServer">IPServer</option>
                    <option value="DynDNS">DynDNS</option>
			        <option value="PeanutHall">PeanutHull</option>
                </select>
		    </span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laServerAdd" name="laServerAdd"></label></span>
		    <span>
		        <input type="text" id="serverIPAddress" class="inputwidth" onblur="CheackStringLenthNull(this.value,'ServerIPAddressStips','laServerAdd',64)" onkeydown="CheckKeyDown(event)" maxlength="64" />
		    </span>
		    <span id="ServerIPAddressStips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laDeviceDomain" name="laDeviceDomain"></label></span>
		    <span>
		        <input type="text" id="domainName" class="inputwidth" onblur="CheackStringLenthNull(this.value,'ServerNameDDNStips2','laDeviceDomain',64)" onkeydown="CheckKeyDown(event)" maxlength="64"  />
		    </span>
		    <span id="ServerNameDDNStips2"></span>
        </div>
        <div id="portNoDDNS_tr" class="subparamswhite displaynone">
            <span class="firstspan"><label name="gePort"></label></span>
		    <span>
		        <input type="text" id="portNo" class="inputwidth" onblur="CheackServerIDIntNum(this.value,'Porttips','gePort',1,65535)" onkeydown="CheckKeyDown(event)" maxlength="5" />
		    </span>
		    <span id="Porttips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laUserName" name="geUserName"></label></span>
		    <span>
		        <input id="UserName" class="inputwidth" maxlength="32" onkeydown="CheckKeyDown(event)" onblur="CheackStringLenth(this.value,'UserNametips','geUserName',32)" />
		    </span>
		    <span id="UserNametips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="gePassword" name="gePassword"></label></span>
		    <span>
		        <input id="Password" type="password" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="16" onfocus="oCheckPassword.focusPassword($('#Password'), $('#ConfirmPassword'))" onblur="oCheckPassword.blurPassword($('#UserName'), $('#Password'), $('#ConfirmPassword'))" />
		    </span>
		    <span id="Passwordtips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laCheckPwd" name="laCheckPwd"></label></span>
		    <span>
		        <input id="ConfirmPassword" type="password" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="16" onfocus="oCheckPassword.focusPassword($('#Password'), $('#ConfirmPassword'))" onblur="oCheckPassword.blurPassword($('#UserName'), $('#Password'), $('#ConfirmPassword'))" />
		    </span>
		    <span id="ConfirmPasswordtips"></span>
        </div>
    </div>
    <div class="pane">
        <div class="subparamswhite">
            <span>
		        <input class="checkbox" type="checkbox" id="PPPOEenabled" onclick="EnablePPPOE()" />
                <label id="laUsePPPOE" name="laUsePPPOE"></label>
		    </span>	
        </div>
	    <div class="subparamsgray">
            <span class="firstspan"><label id="laDevicePPPOEIP" name="laDevicePPPOEIP"></label></span>
            <span><input type="text" id="PPPoEIP" class="inputwidth" disabled="disabled" /></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laUserName" name="geUserName"></label></span>
            <span>
		        <input id="PPPOEUserName" class="inputwidth" maxlength="32" onkeydown="CheckKeyDown(event)" onblur="CheackStringLenth(this.value,'PPPOEUserNametips','jsPPPOEName',32)" />
		    </span>
            <span id="PPPOEUserNametips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="gePassword"></label></span>
            <span>
		        <input id="PPPOEUserPsw" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)" onfocus="oCheckPassword.focusPassword($('#PPPOEUserPsw'), $('#PswConfirm'))" onblur="oCheckPassword.blurPassword($('#PPPOEUserName'), $('#PPPOEUserPsw'), $('#PswConfirm'))" />
		    </span>
            <span id="PPPOEUserPswtips"></span>
        </div>
	    <div class="subparamswhite">
            <span class="firstspan"><label id="laCheckPwd" name="laCheckPwd"></label></span>
            <span>
		        <input id="PswConfirm" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)" onfocus="oCheckPassword.focusPassword($('#PPPOEUserPsw'), $('#PswConfirm'))" onblur="oCheckPassword.blurPassword($('#PPPOEUserName'), $('#PPPOEUserPsw'), $('#PswConfirm'))" />
		    </span>
            <span id="PswConfirmtips"></span>
        </div>
    </div>
    <div class="pane" id="snmp">
        <div id="snmpv1v2c" class="displaynone">
            <div class="mainparams">SNMP v1/v2</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laEnableV1" name="laEnableV1"></label></span>
				<span><input class="checkbox" type="checkbox" id="enablev1" /></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laEnableV2c" name="laEnableV2c"></label></span>
				<span><input class="checkbox" type="checkbox" id="enablev2c" /></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laRwCommunity" name="laRwCommunity"></label></span>
				<span><input type="text" id="rwCommunity" maxlength="32" /></span><span id="rwCommunityTips"></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laRCommunity" name="laRCommunity"></label></span>
				<span><input type="text" id="rCommunity" maxlength="32" /></span><span id="rCommunityTips"></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laTrapIP" name="laTrapIP"></label></span>
				<span><input type="text" id="trapIP" maxlength="40" /></span><span id="trapIPTips"></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laTrapPort" name="laTrapPort"></label></span>
				<span><input type="text" id="trapPort" maxlength="5" /></span><span id="trapPortTips"></span>
			</div>
            <div class="subparamswhite" id="trapCommunityArea">
			    <span class="firstspan"><label id="laTrapCommunity" name="laTrapCommunity"></label></span>
				<span><input type="text" id="trapCommunity" maxlength="16" /></span><span id="trapCommunityTips"></span>
			</div>
        </div>
        <div id="snmpv3c" class="displaynone">
            <div class="mainparams margintop26">SNMP v3</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laEnableV3c" name="laEnableV3c"></label></span>
				<span><input class="checkbox" type="checkbox" id="enablev3c" /></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laRUserName" name="laRUserName"></label></span>
				<span><input type="text" id="rUserName" maxlength="16" /></span><span id="rUserNameTips"></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laSecurityLevel" name="laSecurityLevel"></label></span>
				<span>
				    <select id="rSecurityLevel">
					    <option value="1_1">auth, priv</option>
						<option value="1_0">auth, no priv</option>
						<option value="0_0">no auth, no priv</option>
					</select>
				</span>
				<span></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laAuthAlg" name="laAuthAlg"></label></span>
				<span>
				    <input type="radio" name="rAuthAlg" value="MD5" checked class="netradio" />
					<label>MD5</label>
					<input type="radio" name="rAuthAlg" value="SHA" class="netradio" />
					<label>SHA</label>
			    </span>
				<span></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laAuthPsd" name="laAuthPsd"></label></span>
				<span><input type="password" id="rAuthPsd" maxlength="16" /></span>
				<span id="rAuthPsdTips"></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laPrivacyAlg" name="laPrivacyAlg"></label></span>
				<span>
				    <input type="radio" name="rPrivacyAlg" value="DES" checked class="netradio" />
					<label>DES</label>
					<input type="radio" name="rPrivacyAlg" value="AES" class="netradio" /><label>AES</label>
				</span>
				<span></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laPrivacyPsd" name="laPrivacyPsd"></label></span>
				<span><input type="password" id="rPrivacyPsd" maxlength="16" /></span>
				<span id="rPrivacyPsdTips"></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laRwUserName" name="laRwUserName"></label></span>
				<span><input type="text" id="rwUserName" maxlength="16" /></span>
				<span id="rwUserNameTips"></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laSecurityLevel" name="laSecurityLevel"></label></span>
				<span>
				    <select id="rwSecurityLevel">
					    <option value="1_1">auth, priv</option>
						<option value="1_0">auth, no priv</option>
						<option value="0_0">no auth, no priv</option>
					</select>
				</span>
				<span></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label name="laAuthAlg" id="laAuthAlg"></label></span>
				<span>
				    <input type="radio" name="rwAuthAlg" value="MD5" checked class="netradio" /><label>MD5</label>
					<input type="radio" name="rwAuthAlg" value="SHA" class="netradio" /><label>SHA</label>
				</span>
				<span></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laAuthPsd" name="laAuthPsd"></label></span>
				<span><input type="password" id="rwAuthPsd" maxlength="16" /></span>
				<span id="rwAuthPsdTips"></span>
			</div>
            <div class="subparamsgray">
			    <span class="firstspan"><label id="laPrivacyAlg" name="laPrivacyAlg"></label></span>
				<span>
				    <input type="radio" name="rwPrivacyAlg" value="DES" checked class="netradio" />
					<label>DES</label>
					<input type="radio" name="rwPrivacyAlg" value="AES" class="netradio" />
					<label>AES</label>
				</span>
				<span></span>
			</div>
            <div class="subparamswhite">
			    <span class="firstspan"><label id="laPrivacyPsd" name="laPrivacyPsd"></label></span>
				<span><input type="password" id="rwPrivacyPsd" maxlength="16" /></span>
				<span id="rwPrivacyPsdTips"></span>
			</div>  
        </div>
        <div id="snmpmore">
            <div class="mainparams margintop26"><label id="laSNMPMore" name="laSNMPMore"></label></div>
            <div class="subparamswhite">
			    <span class="firstspan"><label name="laSNMPPort" id="laSNMPPort"></label></span>
				<span><input type="text" id="snmpPort" maxlength="5" /></span>
				<span id="snmpPortTips"></span>
			</div>
        </div>
    </div>

    <div class="pane">
        <div class="subparamswhite">
            <span class="firstspan">
		        <input class="checkbox" type="checkbox" id="enable8021x" />&nbsp;
		        <label id="laEnable8021x" name="laEnable8021x"></label>
		    </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laProtocolType" name="laProtocolType"></label></span>
		    <span><select name="ProtocolType" id="ProtocolType" class="selectwidth"></select></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laEAPOLVersion" name="laEAPOLVersion"></label></span>
		    <span><select name="EAPOLVersion"  id="EAPOLVersion" class="selectwidth"></select></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laUserName" name="geUserName"></label></span>
		    <span>
		        <input id="userName" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="32" onblur="CheackStringLenthNull(this.value,'userNametips','geUserName',32)" onkeyup="CheckInput(event)" />
		    </span>
		    <span id="userNametips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="gePassword"></label></span>
		    <span>
		        <input id="password8021" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)" onfocus="oCheckPassword.focusPassword($('#password8021'), $('#password8021Confirm'))" onblur="oCheckPassword.blurPassword($('#userName'), $('#password8021'), $('#password8021Confirm'))" />
		    </span>
		    <span id="passwordtips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laCheckPwd"></label></span>
		    <span>
		        <input id="password8021Confirm" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)" onfocus="oCheckPassword.focusPassword($('#password8021'), $('#password8021Confirm'))" onblur="oCheckPassword.blurPassword($('#userName'), $('#password8021'), $('#password8021Confirm'))" />
		    </span>
		    <span id="passwordConfirmtips"></span>
        </div>	  
    </div>
  
    <div class="pane">
        <div class="subparamswhite">
            <span class="firstspan"><label id="laVideoDSCP" name="laVideoDSCP"></label></span>
            <span>
		        <input id="VideoDSCP" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" onblur="CheackServerIDIntNum(this.value,'VideoDSCPtips','laVideoDSCP',0,63)" />
		    </span>
            <span id="VideoDSCPtips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laEADSCP" name="laEADSCP"></label></span>
            <span>
		        <input id="EADSCP" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" onblur="CheackServerIDIntNum(this.value,'EADSCPtips','laEADSCP',0,63)" />
		    </span>
            <span id="EADSCPtips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laManageDSCP" name="laManageDSCP"></label></span>
            <span>
		        <input id="ManageDSCP" type="text" class="inputwidth" onkeydown="CheckKeyDown(event)" onblur="CheackServerIDIntNum(this.value,'ManageDSCPtips','laManageDSCP',0,63)" />
		    </span>
            <span id="ManageDSCPtips"></span>
        </div>
    </div> 
    <div class="pane" id="ftp">
        <div class="subparamswhite">
            <span class="firstspan"><label name="laServerAdd"></label></span>
			<span><input name="FtpAddress" id="FtpAddress" class="inputwidth" type="text" maxlength="64" /></span>
			<span id="FtpAddresstips"></span>
        </div>
        <div class="subparamsgray">
            <span  class="firstspan"><label name="gePort"></label></span>
			<span><input name="FtpPort" id="FtpPort" type="text" class="inputwidth" maxlength="5" onblur="CheackServerIDIntNum(this.value,'FtpPorttips','gePort',1,65535)"/></span>
			<span id="FtpPorttips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laFtpUserName" name="geUserName"></label></span>
			<span><input name="FtpUserName" type="text" id="FtpUserName" class="inputwidth" maxlength="32" /></span>
            <span id="spAnonyFtp"><input type="checkbox" id="chAnonyFtp" class="checkbox"/>&nbsp;<label name="laAnonymous"></label></span>
			<span id="FtpUserNametips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="gePassword"></label></span>
			<span>
			    <input id="FtpPassword" type="password" class="inputwidth" maxlength="16" onfocus="oCheckPassword.focusPassword($('#FtpPassword'), $('#FtpPasswordConfirm'))" onblur="oCheckPassword.blurPassword($('#FtpUserName'), $('#FtpPassword'), $('#FtpPasswordConfirm'))" />
			</span>
			<span id="FtpPasswordtips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laCheckPwd"></label></span>
			<span>
			    <input id="FtpPasswordConfirm" type="password" class="inputwidth" maxlength="16" onfocus="oCheckPassword.focusPassword($('#FtpPassword'), $('#FtpPasswordConfirm'))" onblur="oCheckPassword.blurPassword($('#FtpUserName'), $('#FtpPassword'), $('#FtpPasswordConfirm'))" />
			</span>
			<span id="FtpPasswordConfirmtips"></span>
        </div>	
        <div class="subparamsgray displaynone">
            <span class="firstspan"></span>
			<span><input name="FtpPath" type="text" id="FtpPath" class="inputwidth" maxlength="32" /></span>
			<span id="FtpPathtips"></span>
        </div>
        <div class="subparamswhite displaynone">
            <span class="firstspan"></span>
			<span><input name="baseFileName" type="text" id="baseFileName" class="inputwidth" maxlength="32" /></span>
			<span id="baseFileNametips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laPathDepth" name="laPathDepth"></label></span>
			<span>
			    <select class="inputwidth" id="selPathDepth">
				    <option value="0" id="optPathDepth1" name="optPathDepth1"></option>
					<option value="1" id="optPathDepth2" name="optPathDepth2"></option>
					<option value="2" id="optPathDepth3" name="optPathDepth3"></option>
				</select>
			</span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laTopPath" name="laTopPath"></label></span>
			<span>
			    <select class="inputwidth" id="selTopPath" onchange="changeTopPath()">
				    <option value="devName" id="optTopPath1" name="optTopPath1"></option>
					<option value="devId" id="optTopPath2" name="optTopPath2"></option>
					<option value="devIp" id="optTopPath3" name="optTopPath3"></option>
					<option value="customize" name="constantBitRateOpt23"></option>
				</select>
				<input type="text" id="customizePath1" class="inputwidth" maxlength="64" />
			</span>
			<span id="customizePath1Tips" class='formtips'></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laSubPath" name="laSubPath"></label></span>
			<span>
			    <select class="inputwidth" id="selSubPath" onchange="changeSubPath()">
				    <option value="chanName" id="optSubPath1" name="optSubPath1"></option>
					<option value="chanId" id="optSubPath2" name="optSubPath2"></option>
					<option value="customize" name="constantBitRateOpt23"></option>
				</select>
				<input type="text" id="customizePath2" class="inputwidth" maxlength="64" />
			</span>
			<span id="customizePath2Tips" class='formtips'></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laUploadType" name="laUploadType"></label></span>
			<span>
			    <input class="checkbox" type="checkbox" id="uploadPicture" />&nbsp;
				<label id="laUploadPicture" name="laUploadPicture"></label>
			</span>
	        <span id="FtpPathtips"></span>
        </div>
        <div class="subparamswhite">
			<span class="firstspan"></span>
			<span><input type="button" class="button" style="margin-left: 0px;" name="Test" onclick="testFTP()" /></span>
		</div>
    </div>
	
    <div class="pane" id="dvWifi">
        <div id="dvSearchWifi">
            <div class="wifihead">
                <span class="left"><label name="laWirelessList"></label></span>
				<span class="right">
				    <input name="laSearch" class="button" type="button" onClick="getWIFIList()" id="btnSearchWiFi" />
				</span>
            </div>
            <div class="wifilisttitle">
                <span class="wifiline width54"><label name="laSerialNumber"></label></span>
				<span class="wifiline width156"><label>SSID</label></span>
				<span class="wifiline width100"><label name="laNetWorkMode"></label></span>
				<span class="wifiline width100"><label name="laSecurityMode"></label></span>
				<span class="wifiline width65"><label name="laChannel"></label></span>
				<span class="wifiline width85"><label name="laSignalStrength"></label></span>
				<span class="wifiline width75"><label name="laSpeed"></label>(Mbps)</span>
            </div>
            <div id="dvWifiList"></div>
        </div>
        <div id="dvWifiSetting">
            <div class="mainparams margintop26">
			    <label>Wi-Fi</label>
	        </div>
            <div>
			    <span class="firstspan"><label name="laSSID"></label></span>
				<span><input type="text" id="teSSID" class="inputwidth" maxlength="32" /></span>
				<span id="spSSIDTips"></span>
			</div>
            <div class="displaynone">
			    <span class="firstspan"><label name="laChannel"></label></span>
				<span><select id="wifiChannel" class="inputwidth" disabled="disabled"></select></span>
			</div>
            <div>
			    <span class="firstspan"><label name="laWirelessNetworkMode"></label></span>
				<span><input type="radio" name="networkMode" value="infrastructure" class="netradio" />Manage</span>
				<span><input type="radio" name="networkMode" value="adhoc" class="netradio" />Ad-Hoc</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laSecurityMode"></label></span>
				<span>
				    <select id="securityMode" class="inputwidth">
                        <option value="disable">not-encrypted</option>
                        <option value="WEP">WEP</option>
                        <option value="WPA-personal">WPA-personal</option>
                        <option value="WPA-enterprise">WPA-enterprise</option>
                        <option value="WPA2-personal">WPA2-personal</option>
                        <option value="WPA2-enterprise">WPA2-enterprise</option>
                    </select>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laEncryptionType"></label></span>
				<span>
				    <select id="algorithmType" class="inputwidth">
                        <option value="TKIP">TKIP</option>
                        <option value="AES">AES</option>
                        <!--<option value="TKIP/AES">TKIP/AES</option>-->
                    </select>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laAuthType"></label></span>
				<span>
				    <input type="radio" name="authenticationType" value="open" checked="checked" class="netradio" />
					<label name="laOpen"></label>
				</span>
				<span>
				    <input type="radio" name="authenticationType" value="sharedkey" class="netradio" />
					<label name="laShared"></label>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laKeyLength"></label></span>
				<span><input type="radio" name="KeyLength" value="64" checked="checked" class="netradio" />64bit</span>
				<span><input type="radio" name="KeyLength" value="128" class="netradio" />128bit</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laKeyType"></label></span>
				<span>
				    <input type="radio" name="KeyType" value="HEX" class="netradio" />
					<label name="laHex"></label>
				</span>
				<span><input type="radio" name="KeyType" value="ASC" class="netradio" />ASCII</span>
			</div>
            <div>
			    <span class="firstspan">
				    <label name="laKey"></label>&nbsp;1
					<input type="radio" name="encryptionKey" value="1" class="netradio" />
				</span>
				<span><input type="text" id="encryptionKey1" class="inputwidth" /></span>
				<span id="spEncryptKeyTips1"></span>
			</div>
            <div>
			    <span class="firstspan">
				    <label name="laKey"></label>&nbsp;2
					<input type="radio" name="encryptionKey" value="2" class="netradio" />
				</span>
				<span>
				    <input type="text" id="encryptionKey2" class="inputwidth" />
				</span>
				<span id="spEncryptKeyTips2"></span>
			</div>
            <div>
			    <span class="firstspan">
				    <label name="laKey"></label>&nbsp;3
					<input type="radio" name="encryptionKey" value="3" class="netradio" />
				</span>
				<span><input type="text" id="encryptionKey3" class="inputwidth" /></span>
				<span id="spEncryptKeyTips3"></span>
			</div>
            <div>
			    <span class="firstspan">
				    <label name="laKey"></label>&nbsp;4
					<input type="radio" name="encryptionKey" value="4" class="netradio" />
				</span>
				<span>
				    <input type="text" id="encryptionKey4" class="inputwidth" />
				</span>
				<span id="spEncryptKeyTips4"></span>
			</div>
            <div>
			    <span class="firstspan"><label name="laAuthType"></label></span>
				<span>
				    <select id="enterpriseType" class="inputwidth">
                        <option value="EAP-TLS">EAP-TLS</option>
                        <option value="EAP-PEAP">EAP-PEAP</option>
                        <option value="EAP-TTLS">EAP-TTLS</option>
                    </select>
				</span>
			</div>						
            <div>
			    <span class="firstspan"><label name="geUserName"></label></span>
				<span>
				    <input type="text" id="wifiUser" maxlength="32" class="inputwidth" onkeyup="CheckInput(event)"/>
				</span>
				<span id="wifiUserTips"></span>	
			</div>
            <div>
			    <span class="firstspan"><label name="gePassword"></label></span>
				<span>
				    <input type="password" id="wifiPassword" maxlength="32" class="inputwidth" />
				</span>
				<span id="wifiPasswordTips"></span>	
			</div>
            <div>
			    <span class="firstspan"><label name="laPEAPVersion"></label></span>
				<span>
				    <select id="PEAPVersion" class="inputwidth">
                        <option value="0">0</option>
                        <option value="1">1</option>
                    </select>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laPEAPLabel"></label></span>
				<span>
				    <select id="PEAPLabel" class="inputwidth">
                        <option value="old">old</option>
                        <option value="new">new</option>
                    </select>
				</span>
			</div>			
            <div>
			    <span class="firstspan"><label name="laInnerAuthenticationMode"></label></span>
				<span>
				    <select id="innerEAPProtocolType" class="inputwidth">
                        <option value="EAP-GTC">GTC</option>
                        <option value="EAP-MD5">MD5</option>
						<option value="MS-CHAPv2">MSCHAPv2</option>
                    </select>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laInnerAuthenticationMode"></label></span>
				<span>
				    <select id="innerAuthenticationMode" class="inputwidth">
                        <option value="PAP">PAP</option>
                        <option value="MS-CHAPv2">MSCHAPv2</option>
                    </select>
				</span>
			</div>					
            <div>
			    <span class="firstspan"><label name="laAnonymousID"></label></span>
				<span>
				    <input id="anonymousID" class="inputwidth" maxlength="32" onkeyup="CheckInput(event)" />
				</span>
				<span id="anonymousIDTips"></span>	
			</div>
            <div>
			    <span class="firstspan"><label name="laIdentify"></label></span>
				<span>
				    <input id="enterprise1Identify" maxlength="32" class="inputwidth" />
				</span>
				<span id="identifyTips"></span>				
			</div>
            <div>
			    <span class="firstspan"><label name="laPrivateKeyPassword"></label></span>
				<span>
				    <input id="privateKeyPassword" type="password" maxlength="32" class="inputwidth" />
				</span>
				<span id="identifyPasswordTips"></span>	
			</div>
            <div>
			    <span class="firstspan"><label name="laEAPOLVersion"></label></span>
				<span>
				    <select id="wifiEAPOLVersion" class="inputwidth">
                        <option value="1">1</option>
                        <option value="2">2</option>
                    </select>
				</span>
			</div>
            <div>
			    <span class="firstspan"><label name="laCACertificate"></label></span>
				<span>
				    <input id="certificatePath1" class="inputwidth" readonly="true" />
				</span>
				<span>
				    <input type="button" name="btnBrowse" class="button" onclick="browseFilePath('certificatePath1', 1)" />
				</span>				
				<span>
				    <input type="button" name="laUploadCertificate" class="button" onclick="uploadCertificate(0)" />
				</span>
				<span id="certificateTips1"></span>
			</div>
            <div>
			    <span class="firstspan"><label name="laUserCertificate"></label></span>
				<span>
				    <input id="certificatePath2" class="inputwidth" readonly="true" />
				</span>
				<span>
				    <input type="button" name="btnBrowse" class="button" onclick="browseFilePath('certificatePath2', 1)" />
				</span>				
				<span>
				    <input type="button" name="laUploadCertificate" class="button" onclick="uploadCertificate(1)" />
				</span>
				<span id="certificateTips2"></span>
			</div>
            <div>
			    <span class="firstspan"><label name="laPrivateKeyCertificate"></label></span>
				<span>
				    <input id="certificatePath3" class="inputwidth" readonly="true" />
				</span>
				<span>
				    <input type="button" name="btnBrowse" class="button" onclick="browseFilePath('certificatePath3', 1)" />
				</span>
				<span>
				    <input type="button" name="laUploadCertificate" class="button" onclick="uploadCertificate(2)" />
				</span>
				<span id="certificateTips3"></span>
			</div>																																														
        </div>
		<div id="wpsSetting">
		    <div class="mainparams margintop26">
			    <label>WPS</label>
	        </div>
		    <div class="subparamswhite">
			    <input type="checkbox" id="checkEnableWPS" class="checkbox" onclick="enableWPS();" />
				<label name="laEnableWPS"></label>
	        </div>
		    <div class="subparamsgray">
				<span class="firstspan"><label name="laPinCode"></label></span>
				<span>
			        <input type="text" id="devicePinCode" class="inputwidth" readonly="true" />
				    <input type="button" id="pinCodeGenerate" name="pinCodeGenerate" class="button" onclick="generagePINCode();" />
				</span>
	        </div>
		    <div class="subparamswhite">
			    <span class="firstspan">
					<input type="radio" id="radioAutoConnect" class="radio" checked="checked" onclick="chooseConnectMode(0);" />
					<label name="autoConnect"></label>				
				</span>
				<span>
				    <input type="button" id="btnAutoConnect" name="laConnect" class="button" onclick="pbcConnect();" />
				</span>
				<span id="pbcConnectTips"></span>
	        </div>			
		    <div class="subparamswhite">
			    <span class="firstspan">
					<input type="radio" id="radioManuConnect" class="radio" onclick="chooseConnectMode(1);" />
					<label name="manuConnect"></label>		
				</span>
				<span>
				   <input type="button" id="btnManuConnect" name="laConnect" class="button" onclick="manuConnect();" /> 
				</span>
                <span id="doManuConnectTips"></span>
	        </div>	
		    <div class="subparamsgray">
			    <span class="firstspan"><label name="laSSID"></label></span>
				<span>
				    <input type="text" id="txtWPSSSID" class="inputwidth" maxlength="32" />
				</span>
				<span id="spWPSSSIDTips"></span>
	        </div>								
		    <div class="subparamswhite">
			    <span class="firstspan"><label name="laApPinCode"></label></span>
				<span>
				    <input type="text" id="txtApPinCode" class="inputwidth" maxlength="8" onkeyup="CheckInput(event)" />
				</span>
				<span id="manuConnectTips"></span>
	        </div>
			<div id="main_plugin" name="main_plugin" class="plugin0"></div>						
		</div>
    </div>
    <div id="dvUPNP" class="pane">
        <div class="subparamswhite">
          <span class="firstspan"><input type="checkbox" id="chEnableUPnP" class="checkbox"/>&nbsp;<label id="laEnableUPnP" name="laEnableUPnP"></label></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laFriendlyName"></label></span>
            <span>
                <input type="text" id="txtUPnPName" class="inputwidth" maxlength="64" onblur="!CheackStringLenthNull(this.value, 'spUPnPNameTips', 'laFriendlyName', 64)" />
            </span>
            <span id="spUPnPNameTips"></span>
        </div>
  	</div>
    <div id="dv3G" class="pane">
        <div class="mainparams">
            <span><label name="laDialParam"></label></span>
        </div>
        <div class="subparamswhite">
          <span class="firstspan"><label name="laDialMode"></label></span>
          <span><select id="selDialMode" class="selectwidth"><option name="aModeAuto" value="auto"/><option name="aModeManual" value="manual"></select></span>
        </div>
        <div class="subparamsgray">
          <span class="firstspan"><label name="laDialNumber"></label></span>
          <span><input type="text" class="inputwidth" id="txtDialNumber"/></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="geUserName"></label></span>
            <span><input type="text" class="inputwidth" id="txtDialUserName"/></span>
        </div>
        <div class="subparamsgray">
          <span class="firstspan"><label name="gePassword"></label></span>
          <span><input type="password" class="inputwidth" id="txtDialPassword"/></span>
        </div>
         <div class="subparamswhite">
            <span class="firstspan"><label>APN</label></span>
            <span><input type="text" class="inputwidth" id="txtAPN"/></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label>MTU</label></span>
            <span><input type="text" class="inputwidth" id="txt3GMTU" maxlength="4"/></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laVerifyProto"></label></span>
            <span><select id="selVerifyProto" class="selectwidth"><option name="aModeAuto" value="auto"/><option value="CHAP">CHAP</option><option value="PAP">PAP</option></select></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laSwitchMode"></label></span>
            <span><select id="selSwitchMode" class="selectwidth"><option name="aModeAuto" value="auto"/><option name="opt3GFirst" value="3GFirst"><!--<option value="manualto2G">2G</option>--><option value="manualto3G">3G</option></select></span>
        </div>
        <div class="subparamswhite">
          <span class="firstspan"><label name="laOfflineTime"></label></span>
          <span><input type="text" class="inputwidth" id="txtOffTime" maxlength="5"/>&nbsp;<label name="laSecond"></label></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laPhoneNumber"></label></span>
            <span><input type="text" class="inputwidth" id="txtPhoneNumber" maxlength="32"/></span>
        </div>
        <div class="textalignright margintop10">
          <span id="spResTips"></span><span><input type="button" onclick="setDialParam()" name="laSaveBtn" class="button"/></span>
        </div>
        <div class="mainparams margintop26">
            <span><label name="laDialStatus"></label></span>
        </div>
        <div id="dvDialStatusInfo" class="margintop10">
            <div class="firstdiv"><span class="firstspan"><label name="laRealtimeMode"></label></span><span id="spRealtimeMode"></span></div>
            <div>
                <span class="firstspan"><label name="laUIMStatus"></label></span>
                <span id="spTransUIMStatus"></span>
            </div>
            <div>
                <span class="firstspan"><label name="laSignalStrength"></label></span>
                <span id="spSignalStrength"></span>
            </div>
            <div>
                <span class="firstspan"><label name="laDialStatus"></label></span>
                <span id="spDialStatus"></span>
            </div>
            <div>
                <span class="firstspan"><label name="laIpAddress"></label></span>
                <span id="spIpAddress"></span>
            </div>
            <div>
                <span class="firstspan"><label name="jsMaskAdd"></label></span>
                <span id="spMaskAdd"></span>
            </div>
            <div>
                <span class="firstspan"><label name="jsGateAdd"></label></span>
                <span id="spGateAdd"></span>
            </div>
            <div>
                <span class="firstspan"><label name="laDNSAddress"></label></span>
                <span id="spDNSAddress"></span>
            </div>
        </div>
        <div id="dvRefreshBtn" class="textalignright margintop10">
            <span id="spDialStatusTips"></span><span><input type="button" class="button displaynone" id="btnDialCtrl" name="laConnect" onclick="ia(Cfg3G).setDialStatus()"/><input name="btnRefresh" class="button" type="button" onclick="ia(Cfg3G).getDialStatus()"/></span>
        </div>
        <div class="mainparams margintop26">
            <span><label name="laWhiteList"></label></span>
        </div>
        <div class="subparamswhite"><span class="firstspan"><input type="checkbox" class="checkbox" id="chEnableSMSAlarm"/>&nbsp;<label name="laEnableSMSAlarm"></label></span></div>
    	<div id="dvWhiteList">
            <div id="dvWhiteListHeader" class="margintop10 listheader">
                <span class="width156"><label name="laSerialNumber"></label></span>
                <span class="width300"><label name="laPhoneNumber"></label></span>
            </div>
    		<div id="dvWhiteListContent" class="listcontent"></div>
        </div>
        <div id="dvWhiteListBtn" class="textalignright margintop10">
            <span id="spWLResTips"></span><span><input id="btnSaveWhiteList" name="laSaveBtn" class="button" type="button" onclick="saveWhiteList()" /></span>
        </div>
        <div class="mainparams margintop26">
            <span><label name="laSMS"></label></span>
        </div>
        <div id="dvSMSList">
            <div id="dvSMSListBtn" class="subparamswhite">
                <label name="laStartTime"></label>&nbsp;<input id="txtSMSStartTime" type="text" class="Wdate" onclick="CreateCalendar(0)" style="width:135px;"/>
                <label name="laEndTime"></label>&nbsp;<input id="txtSMSStopTime" type="text" class="Wdate" onclick="CreateCalendar(0)" style="width:135px;"/>
                <input id="btnSearchSMS" name="laSearch" class="button" type="button" onclick="ia(Cfg3G).getSMSList();"/>
                <input id="inWriteSMS" name="WriteSMS" class="wbutton" type="button"  onclick="editOneMessage()"/>
            </div>
            <div id="dvSMSListHeader" class="margintop10 height25 bgeaeaea">
                <span class="width60"><label name="laSerialNumber"></label></span>
                <span class="width100"><label name="laState"></label></span>
                <span class="width100"><label name="laSender"></label></span>
                <span class="width268"><label name="laReceiveTime"></label></span>
            </div>
            <div id="dvSMSListContent" class="listcontent"></div>
        </div>
  	</div>
	<div id="dvEmail" class="pane">
        <div class="mainparams">
            <span><label id="laSender" name="laSender"></label></span>
        </div>
        <div class="subparamswhite margintop10">
            <span class="firstspan"><label id="laSenderName" name="laSenderName"></label></span>
            <span> 
                <input name="SenderName"  id="SenderName" type="text" class="inputwidth" value="" maxlength="32"  onblur="CheackStringLenth(this.value,'SenderNametips','laSenderName',32)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="SenderNametips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laSenderAddress" name="laSenderAddress"></label></span>
            <span> 
                <input name="SenderAddress"  id="SenderAddress" type="text" class="inputwidth" value="" maxlength="48" onblur="CheackStringLenth(this.value,'SenderAddresstips','laSenderAddress',48)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="SenderAddresstips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laSMTPServer"></label></span>
            <span> 
                <input type="text" name="SMTPServerAddress" id="SMTPServerAddress" class="inputwidth" onBlur="CheackStringLenth(this.value,'SMTPServerAddressStips','laServerAdd',32)" onkeydown="CheckKeyDown(event)" onkeyup="CheckInput(event)" maxlength="32" />
            </span>
            <span id="SMTPServerAddressStips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laSMTPPort"></label></span>
            <span> 
                <input name="SMTPPort"  id="SMTPPort" type="text" class="inputwidth" value="" maxlength="5" onblur="CheackServerIDIntNum(this.value,'SMTPPorttips','laSMTPPort',1,65535)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="SMTPPorttips"></span>
        </div>
        <div class="subparamswhite">
            <span><input type="checkbox" class="checkbox" name="SSL" id="SSL" width="80px"/>&nbsp;
            <label id="laUseSSL" name="laUseSSL"></label></span>
        </div>	
        <div class="subparamsgray">
            <span class="firstspan"><label id="laMailInterval" name="laMailInterval"></label></span>
            <span> 
                <select name="MailInterval"  id="MailInterval" class="selectwidth">
                    <option value="2" id="MailIntervalOpt1" name="MailIntervalOpt1"></option>
                    <option value="3" id="MailIntervalOpt2" name="MailIntervalOpt2"></option>
                    <option value="4" id="MailIntervalOpt3" name="MailIntervalOpt3"></option>
                    <option value="5" id="MailIntervalOpt4" name="MailIntervalOpt4"></option>
                </select>
            </span>
            <span>
                <input type="checkbox" name="Attachment" id="Attachment" class="checkbox" onclick="EnableAttachment()"/>&nbsp;
                <label id="laAttachment" name="laAttachment"></label>
            </span>
        </div>
        <div class="subparamswhite">
            <span> 
                <input type="checkbox" name="authenticationMode" id="authenticationMode" class="checkbox" onclick="EnableAuthen()"/>&nbsp;
                <label id="laServerAuthentication" name="laServerAuthentication"></label>
            </span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laUserName" name="geUserName"></label></span>
            <span> 
                <input id="EmailUName" class="inputwidth" onkeydown="CheckKeyDown(event)" maxlength="32" onblur="CheackStringLenthNull(this.value,'EmailUNametips','geUserName',32)" onkeyup="CheckInput(event)"/>
            </span>
            <span id="EmailUNametips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="gePassword" name="gePassword"></label></span>
            <span> 
                <input id="EmailPassword" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)" onfocus="oCheckPassword.focusPassword($('#EmailPassword'), $('#EmailPwdConfirm'))" onblur="oCheckPassword.blurPassword($('#EmailUName'), $('#EmailPassword'), $('#EmailPwdConfirm'))"/>
            </span>
            <span id="EmailPasswordtips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laCheckPwd" name="laCheckPwd"></label></span>
            <span> 
                <input id="EmailPwdConfirm" type="password" class="inputwidth" maxlength="16" onkeydown="CheckKeyDown(event)"onfocus="oCheckPassword.focusPassword($('#EmailPassword'), $('#EmailPwdConfirm'))" onblur="oCheckPassword.blurPassword($('#EmailUName'), $('#EmailPassword'), $('#EmailPwdConfirm'))"/>
            </span>
            <span id="EamilPwdConfirmtips"></span>
        </div>
        <div class="mainparams margintop26">
            <span><label id="laReceiver" name="laReceiver"></label></span>
        </div>										
        <div class="subparamswhite margintop10">
            <span class="firstspan"><label name="laReceiverName1"></label></span>
            <span> 
                <input id="ReceiverName1" type="text" class="inputwidth" maxlength="32"  onblur="CheackStringLenth(this.value,'ReceiverNametips1','laReceiverName',32)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="ReceiverNametips1"></span>
        </div>	
        <div class="subparamsgray">
            <span class="firstspan"><label name="laReceiverAddress1"></label></span>
            <span> 
                <input id="ReceiverAddress1" type="text" class="inputwidth" maxlength="48"  onblur="CheackStringLenth(this.value,'ReceiverAddresstips1','laReceiverAddress',48)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span><input type="button" class="button" name="Test" onclick="testEmail()" /></span>
            <span id="ReceiverAddresstips1"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laReceiverName2"></label></span>
            <span> 
                <input id="ReceiverName2" type="text" class="inputwidth" maxlength="32" onblur="CheackStringLenth(this.value,'ReceiverNametips2','laReceiverName',32);" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="ReceiverNametips2"></span>
        </div>	
        <div class="subparamsgray">
            <span class="firstspan"><label name="laReceiverAddress2"></label></span>
            <span> 
                <input id="ReceiverAddress2" type="text" class="inputwidth" maxlength="48"  onblur="CheackStringLenth(this.value,'ReceiverAddresstips2','laReceiverAddress',48)" onkeydown="CheckKeyDown(event)"/>
            </span>
            <span id="ReceiverAddresstips2"></span>
        </div>
        <div id="dvReceiver3" class="displaynone">
            <div class="subparamswhite">
                <span class="firstspan"><label name="laReceiverName3"></label></span>
                <span> 
                    <input id="ReceiverName3" type="text" class="inputwidth" maxlength="32" onblur="CheackStringLenth(this.value,'ReceiverNametips3','laReceiverName',32);" onkeydown="CheckKeyDown(event)"/>
                </span>
                <span id="ReceiverNametips3"></span>
            </div>	
            <div class="subparamsgray">
                <span class="firstspan"><label name="laReceiverAddress3"></label></span>
                <span> 
                    <input id="ReceiverAddress3" type="text" class="inputwidth" maxlength="48"  onblur="CheackStringLenth(this.value,'ReceiverAddresstips3','laReceiverAddress',48)" onkeydown="CheckKeyDown(event)"/>
                </span>
                <span id="ReceiverAddresstips3"></span>
            </div>
        </div>
    </div>
    <div id="dvNAT" class="pane">
        <div class="subparamswhite">
          <span><input type="checkbox" class="checkbox" id="chEnablePortMap"/>&nbsp;<label name="laEnablePortMap"></label></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laUPnPMapType"></label></span>
            <span>
                <select id="selUPnPMapType" class="inputwidth">
                    <option value="auto" name="aModeAuto"></option>
                    <option value="manual" name="aModeManual"></option>
                </select>
            </span>
        </div>
        <div class="listHead" style="margin-top:10px;"><span class="upnpfirst"></span><span class="upnpsecond"><label name="laPortsType"></label></span><span class="upnpthird"><label name="laExternalPort"></label></span><span class="upnpfouth"><label name="laNatRouterWanAddr"></label></span><!--<span class="upnpfive"><label name="laInterPort"></label></span>--><span class="upnpsix"><label name="laState"></label></span></div>
        <div id="divPortsMapList">
        	<div><span class="upnpfirst"><input type="checkbox" class="checkbox" id="chHTTPPortMap" disabled/></span><span class="upnpsecond">HTTP</span><span class="upnpthird"></span><span class="upnpfouth"></span><!--<span class="upnpfive"></span>--><span class="upnpsix"></span></div>
            <div><span class="upnpfirst"><input type="checkbox" class="checkbox" id="chRTSPPortMap" disabled/></span><span class="upnpsecond">RTSP</span><span class="upnpthird"></span><span class="upnpfouth"></span><!--<span class="upnpfive"></span>--><span class="upnpsix"></span></div>
            <div><span class="upnpfirst"><input type="checkbox" class="checkbox" id="chSDKPortMap" disabled/></span><span class="upnpsecond"><label name="laSDKPort"></label></span><span class="upnpthird"></span><span class="upnpfouth"></span><!--<span class="upnpfive"></span>--><span class="upnpsix"></span></div>
        </div>
  	</div>
  	<div id="dv28181Cfg" class="pane">
        <div class="subparamswhite">
            <span>
                <input class="checkbox" type="checkbox" id="ch28181Enable"/>
                <label id="laEnable28181" name="laEnable28181"></label>
            </span>
            <span class="paddingleft10"><label id="la28181Explain" name="la28181Explain" class="displaynone" style="font-weight: bold;"></label></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laLocalSIPPort" name="laLocalSIPPort"></label></span>
            <span><input type="text" id="teLocalSIPPort" class="inputwidth" maxlength="5" disabled="disabled" onblur="CheackServerIDIntNum(this.value,'LocalSIPPortTips','laLocalSIPPort',1024,65535)"/></span>
            <span id="LocalSIPPortTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laSIPServerID" name="laSIPServerID"></label></span>
            <span><input type="text" id="teSIPServerID" class="inputwidth" disabled="disabled" maxlength="64" onblur="CheackStringLenthNull(this.value, 'SIPServerIDTips', 'laSIPServerID', 64)"/></span>
            <span id="SIPServerIDTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laSIPSeverDomain" name="laSIPSeverDomain"></label></span>
            <span><input type="text" id="teSIPSeverDomain" class="inputwidth" disabled="disabled" maxlength="128" onblur="CheackStringLenthNull(this.value, 'SIPSeverDomainTips', 'laSIPSeverDomain', 128)"/></span>
            <span id="SIPSeverDomainTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laSIPServerAddr" name="laSIPServerAddr"></label></span>
            <span><input type="text" id="teSIPServerAddr" class="inputwidth" disabled="disabled" maxlength="128" onblur="CheackStringLenthNull(this.value, 'SIPServerAddrTips', 'laSIPServerAddr', 128)"/></span>
            <span id="SIPServerAddrTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laSIPServerPort" name="laSIPServerPort"></label></span>
            <span><input type="text" id="teSIPServerPort" class="inputwidth" maxlength="5" disabled="disabled" onblur="CheackServerIDIntNum(this.value,'SIPServerPortTips','laSIPServerPort',1024,65535)"/></span>
            <span id="SIPServerPortTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laSIPUserName" name="laSIPUserName"></label></span>
            <span><input type="text" id="teSIPUserName" class="inputwidth" disabled="disabled" maxlength="64" onblur="CheackStringLenthNull(this.value, 'SIPUserNameTips', 'laSIPUserName', 64)"/></span>
            <span id="SIPUserNameTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laSIPAuthenticationID" name="laSIPAuthenticationID"></label></span>
            <span><input type="text" id="teSIPAuthenticationID" class="inputwidth" disabled="disabled" maxlength="64" onblur="CheackStringLenthNull(this.value, 'SIPAuthenticationIDTips', 'laSIPAuthenticationID', 64)"/></span>
            <span id="SIPAuthenticationIDTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laSIPAuthenticationPswd" name="laSIPAuthenticationPswd"></label></span>
            <span><input type="password" id="teSIPAuthenticationPswd" class="inputwidth" disabled="disabled" maxlength="32" onfocus="oCheckPassword.focusPassword($('#teSIPAuthenticationPswd'), $('#teSIPAuthenticationPswdConfirm'))" onblur="oCheckPassword.blurPassword($('#teSIPUserName'), $('#teSIPAuthenticationPswd'), $('#teSIPAuthenticationPswdConfirm'))"/></span>
            <span id="SIPAuthenticationPswdTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label name="laCheckPwd"></label></span>
            <span><input type="password" id="teSIPAuthenticationPswdConfirm" class="inputwidth" disabled="disabled" maxlength="32" onfocus="oCheckPassword.focusPassword($('#teSIPAuthenticationPswd'), $('#teSIPAuthenticationPswdConfirm'))" onblur="oCheckPassword.blurPassword($('#teSIPUserName'), $('#teSIPAuthenticationPswd'), $('#teSIPAuthenticationPswdConfirm'))"/></span>
            <span id="SIPAuthenticationPswdConfirmTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laSIPExpiration" name="laSIPExpiration"></label></span>
            <span><input type="text" id="teSIPExpiration" class="inputwidth" disabled="disabled" onblur="CheackServerIDIntNum(this.value, 'SIPExpirationTips', 'laSIPExpiration', 30, 2147483647, getNodeValue('optionSecond'))"/></span>
            <span><label name="optionSecond"></label></span>
            <span id="SIPExpirationTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="laHeartBeatPeriod" name="laHeartBeatPeriod"></label></span>
            <span><input type="text" id="teHeartBeatPeriod" class="inputwidth" disabled="disabled" onblur="CheackServerIDIntNum(this.value, 'HeartBeatPeriodTips', 'laHeartBeatPeriod', 1, 255, getNodeValue('optionSecond'))"/></span>
            <span><label name="optionSecond"></label></span>
            <span id="HeartBeatPeriodTips"></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laMaxHeartBeatTimeout" name="laMaxHeartBeatTimeout"></label></span>
            <span><input type="text" id="teMaxHeartBeatTimeout" class="inputwidth" disabled="disabled" onblur="CheackServerIDIntNum(this.value, 'MaxHeartBeatTimeoutTips', 'laMaxHeartBeatTimeout', 1, 255, '')"/></span>
            <span id="MaxHeartBeatTimeoutTips"></span>
        </div>
        <div class="subparamsgray">
            <span class="firstspan"><label id="la28181Stream" name="la28181Stream"></label></span>
            <span><select id="sel28181Stream" class="selectwidth">
                <option name="streamTypeOpt1" value="1"></option>
                <option name="streamTypeOpt2" value="2"></option>
            </select></span>
        </div>
        <div class="subparamswhite">
            <span class="firstspan"><label id="laCameraID" name="laCameraID"></label></span>
            <span><input type="text" id="teCameraID" class="inputwidth" disabled="disabled" maxlength="64" onblur="CheackStringLenthNull(this.value, 'CameraIDTips', 'laCameraID', 64)"/></span>
            <span id="CameraIDTips"></span>
        </div>
        <div id="dvAlarmInEncode">
            <div class="listHead">
                <span class="SIPAlarmIDfirstspan"><label name="laAlarminnumber"></label></span>
                <span class="SIPAlarmIDsecondspan"><label name="laAlarmInEncodeID"></label></span>
            </div>
            <div id="dvAlarmInList"></div>
        </div>

        <div id="dvSIPEditText">
          <input type="text" id="SIPAlarmInIDText" maxlength="64">
        </div>
    </div>
    <div class="pane">
		<div class="subparamswhite">
			<span><input type="checkbox" class="checkbox" id="chEnableEZVIZ"/>&nbsp;<label name="laEnableEZVIZ"></label></span>
			<span class="paddingleft10"><label id="laEZVIZExplain" name="laEZVIZExplain" class="displaynone" style="font-weight: bold;"></label></span>
		</div>
	</div>
</div>

<div id="dvRouteAdListWnd" class="displaynone ipcontent">
	<div class="windowtile">
        <span><label name="RouterOpt"></label></span>
    </div>
    <div class="listHead"><span class="first"><label name="laSerialNumber"></label></span><span class="second"><label name="">IPv6</label></span></div>
    <div id="dvRouteAdList"></div>
    <div class="routeadListfoot">
        <span><input type="button" class="savebtn" id="" name="aStyleClose" onclick="$.modal.impl.close();" /></span>
    </div>
</div>
<div id="dvWhiteListWnd" class="displaynone whitelistwnd">
    <div class="windowtile">
        <span><label name="laWhiteList"></label></span>
    </div>
    <div>
        <div class="subparamswhite">
            <span class="firstspan"><label name="laPhoneNumber"></label></span>
            <span>
			    <input type="text" id="txtWhiteListNum"  class="inputwidth" maxlength="32"/>
			</span>
        </div>
        <div>
            <table cellspacing="0" cellpadding="0" class="usertable" id="">
	            <tr>
	                <td valign="top" class="borderc0c0c0 width156">
		                <table cellpadding="0" cellspacing="0" class="widthpersent100">
		                    <tr class="height25">
			                    <td class="permissiontitle"><label name="laCtrlPermission"></label></td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chSMSAlarm" />&nbsp;
			                        <label name='laSMSAlarm'></label>
			                    </td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chSMSCtrl" />&nbsp;
			                        <label name='laSMSCtrl'></label>
			                    </td>
		                    </tr>
		                    <tr class="height25">
			                    <td>   
								    <input class="usercheckbox" type="checkbox" id="chCallCtrl" />&nbsp;
			                        <label name='laCallCtrl'></label>
			                    </td>
		                    </tr>
		                </table>
	                </td>
                    <td valign="top" class="borderc0c0c0">
		                <table cellpadding="0" cellspacing="0" class="widthpersent100" id="taSMSAlarmType">
		                    <tr class="height25">
			                    <td class="permissiontitle" colspan="2"><label name="laAlarmPermission"></label></td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chHdFull" value="diskfull"/>&nbsp;
			                        <label name='hdFull'></label>
			                    </td>
                                <td>
		                            <input class="usercheckbox" type="checkbox" id="chHdError" value="diskerror"/>&nbsp;
			                        <label name='hdError'></label>
		                        </td>
		                    </tr>
		                    <tr class="height25">
		                        <td>
			                        <input class="usercheckbox" type="checkbox" id="chNicBroken" value="nicbroken"/>&nbsp;
			                        <label name='ExceptionTypeOpt3'></label>
			                    </td>
                                <td>
			                        <input class="usercheckbox" type="checkbox" id="chIpConflict" value="ipconflict"/>&nbsp;
			                        <label name='ExceptionTypeOpt4'></label>
			                    </td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chIllAccess" value="illaccess"/>&nbsp;
			                        <label name='ExceptionTypeOpt5'></label>
			                    </td>
                                <td>
			                        <input class="usercheckbox" type="checkbox" id="chAlarmInExc" value="AlarmInErr"/>&nbsp;
			                        <label name='laAlarmInExc'></label>
			                    </td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chTamper" value="tamper"/>&nbsp;
			                        <label name='aBlockAlarm'></label>
			                    </td>
                                <td>
			                        <input class="usercheckbox" type="checkbox" id="chVmd" value="vmd"/>&nbsp;
			                        <label name='aMoveDetection'></label>
		                        </td>
		                    </tr>
		                    <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chPIR" value="pir"/>&nbsp;
			                        <label name='laPIRAlarm'></label>
			                    </td>
                                <td>
                                	<input class="usercheckbox" type="checkbox" id="chWireless" value="wireless"/>&nbsp;
			                        <label name='laWirelessAlarm'></label>
		                        </td>
		                    </tr>
                            <tr class="height25">
			                    <td>
			                        <input class="usercheckbox" type="checkbox" id="chCallhelp" value="callhelp"/>&nbsp;
			                        <label name='OptCallHelp'></label>
			                    </td>
                                <td>
		                        </td>
		                    </tr>
		                </table>
	                </td>
	            </tr>
            </table>
        </div>
        <div class="userfoot">
            <span class='formtips' id="CheckResultTips"></span>
            <span><input type="button" class="savebtn" id="setUserInfoBtn" name="laOK" onclick="saveOneWhiteList()" /></span>
            <span><input name="laCancel" type="button" class="savebtn" id= "GoBackListBtn" onclick="$.modal.impl.close();" /></span>
        </div>
    </div>
</div>
<div id="dvSMSContent" class="displaynone smscontentwnd">
	<div class="windowtile">
        <span><label name="laSMS"></label></span>
    </div>
    <div class="subparamswhite margintop26">
        <span class="firstspan left"><label name="laPhoneNumber"></label></span>
        <span><input type="text" id="txtSMSPhoneNUm" class="inputwidth" maxlength="32"/></span>
    </div>
    <div class="smscontent margintop10" id="dvSMSRecContent">
        <span class="firstspan left"><label name="laSMSContent"></label></span>
        <span>
            <textarea id="txtSMSContent" class="txtcontent" disabled="disabled"/>
        </span>
    </div>
    <div class="smscontent margintop10">
        <span class="firstspan left"><label name="laSMSSendContent"></label></span>
        <span>
            <textarea id="txtSendSMSContent" class="txtcontent"/>
        </span>
    </div>
    <div class="userfoot">
        <span class='formtips' id="spCheckResultTips"></span>
        <span><input type="button" class="savebtn" id="" name="laSend" onclick="sendOneMessage()"/></span>
        <span><input type="button" class="savebtn" id="" name="laCancel" onclick="$.modal.impl.close();" /></span>
    </div>
</div>