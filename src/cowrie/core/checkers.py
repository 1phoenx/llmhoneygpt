# Copyright (c) 2009-2014 Upi Tamminen <desaster@gmail.com>
# See the COPYRIGHT file for more information

"""
This module contains ...
"""

from __future__ import absolute_import, division

from sys import modules
import time
from twisted.conch import error
from twisted.conch.ssh import keys
from twisted.cred.checkers import ICredentialsChecker
from twisted.cred.credentials import ISSHPrivateKey
from twisted.cred.error import UnauthorizedLogin, UnhandledCredentials
from twisted.internet import defer
from twisted.python import failure, log

from zope.interface import implementer

import cowrie
from cowrie.core import auth
from cowrie.core import credentials
from cowrie.core.config import CowrieConfig
import os
import json

@implementer(ICredentialsChecker)
class HoneypotPublicKeyChecker(object):
    """
    Checker that accepts, logs and denies public key authentication attempts
    """

    credentialInterfaces = (ISSHPrivateKey,)

    def requestAvatarId(self, credentials):
        _pubKey = keys.Key.fromString(credentials.blob)
        log.msg(eventid='cowrie.client.fingerprint',
                format='public key attempt for user %(username)s of type %(type)s with fingerprint %(fingerprint)s',
                username=credentials.username,
                fingerprint=_pubKey.fingerprint(),
                key=_pubKey.toString('OPENSSH'),
                type=_pubKey.sshType())

        return failure.Failure(error.ConchError('Incorrect signature'))


@implementer(ICredentialsChecker)
class HoneypotNoneChecker(object):
    """
    Checker that does no authentication check
    """

    credentialInterfaces = (credentials.IUsername,)

    def requestAvatarId(self, credentials):
        return defer.succeed(credentials.username)


@implementer(ICredentialsChecker)
class HoneypotPasswordChecker(object):
    """
    Checker that accepts "keyboard-interactive" and "password"
    """

    credentialInterfaces = (credentials.IUsernamePasswordIP, credentials.IPluggableAuthenticationModulesIP)

    def __init__(self,protocol_type="ssh"):
        self.protocol_type=protocol_type

    def requestAvatarId(self, credentials):
        print (credentials)
        if hasattr(credentials, 'password'):
            if self.checkUserPass(credentials.username, credentials.password,
                                  credentials.ip):
                return defer.succeed(credentials.username)
            else:
                return defer.fail(UnauthorizedLogin())
        elif hasattr(credentials, 'pamConversion'):
            return self.checkPamUser(credentials.username,
                                     credentials.pamConversion, credentials.ip)
        return defer.fail(UnhandledCredentials())

    def checkPamUser(self, username, pamConversion, ip):
        r = pamConversion((('Password:', 1),))
        return r.addCallback(self.cbCheckPamUser, username, ip)

    def cbCheckPamUser(self, responses, username, ip):
        for (response, zero) in responses:
            if self.checkUserPass(username, response, ip):
                return defer.succeed(username)
        return defer.fail(UnauthorizedLogin())

    def checkUserPass(self, theusername, thepassword, ip):
        # UserDB is the default auth_class
        authname = auth.UserDB

        # Is the auth_class defined in the config file?
        if CowrieConfig().has_option('honeypot', 'auth_class'):
            authclass = CowrieConfig().get('honeypot', 'auth_class')
            authmodule = "cowrie.core.auth"

            # Check if authclass exists in this module
            if hasattr(modules[authmodule], authclass):
                authname = getattr(modules[authmodule], authclass)
            else:
                log.msg('auth_class: %s not found in %s' % (authclass, authmodule))

        theauth = authname()
        dst_ip = ''
        dst_port ='22'
        src_ip = ''
        src_port = ''
        if self.protocol_type=='telnet':
            t = os.popen('netstat -an |grep -e  "[1-9]:2223"').read()
            dst_port='23'
            if '2223' in t:
                r = t.split()
                print(r)
                dst_ip= r[3].split(':')[0]
                dst_port= r[3].split(':')[1]
                src_ip = r[4].split(':')[0]
                src_port = r[4].split(':')[1]
        else:
            t = os.popen('netstat -an |grep -e  "[1-9]:2222"').read()

            if '2222' in t:
                r = t.split()
                print(r)
                dst_ip = r[3].split(':')[0]
                dst_port = r[3].split(':')[1]
                src_ip = r[4].split(':')[0]
                src_port = r[4].split(':')[1]


        if theauth.checklogin(theusername, thepassword, ip):
            cowrie.w_json(
                'userlogin',
                "Credential Access",
                "login attempt [{0}/{1}] succeeded".format(theusername, thepassword),
                ip,
                src_port,
                dst_port=dst_port,
                protocol=self.protocol_type
            )
            log.msg(eventid='cowrie.login.success',
                    format='login attempt [%(username)s/%(password)s] succeeded',
                    username=theusername,
                    password=theusername)
            return True
        else:
            cowrie.w_json(
                'userlogin',
                "Credential Access",
                "login attempt [{0}/{1}] failed".format(theusername, thepassword),
                ip,
                src_port,
                dst_port=dst_port,
                protocol=self.protocol_type
            )

            log.msg(eventid='cowrie.login.failed',
                    format='login attempt [%(username)s/%(password)s] failed',
                    username=theusername,
                    password=thepassword)
            return False



