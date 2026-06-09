# setup version
from twisted._version import __version__ as version
from twisted.python import log
import datetime
import time
import json
import os
import socket

__version__ = version.short()


def w_json(info,alert,tshark,src_host,src_port,dst_host='',dst_port='22',protocol='ssh',
           pot_id='ssh',request='',timestamp=''):
    info=info.replace('cowrie.','')
    if "dst_host" in os.environ:
        dst_host=os.environ["dst_host"]
    elif dst_host=='':
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        try:
            s.connect(('8.8.8.8', 80))
            dst_host = s.getsockname()[0]
        finally:
            s.close()
    if protocol=='ssh':
        dst_port='22'
    else:
        dst_port = '23'
    j={'info': info,
       'alert': alert,
       'tshark': tshark,
       'src_host': src_host,
       'src_port': src_port,
       'dst_host': dst_host,
       'dst_port': dst_port,
       'protocol': protocol,
       'pot_id': pot_id,
       'request': request,
       'timestamp':datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S.%f')
    }
    log_dir = os.getenv("HONEYGPT_JSON_LOG_DIR") or '/cowrie/cowrie-git/var/json'
    if "alert" not in j.keys():
        j["alert"] = 'Initial Access'
    try:
        os.makedirs(log_dir, exist_ok=True)
        with open(os.path.join(log_dir, protocol+'_' + time.strftime("%m_%d", time.localtime()) + '.json'), 'a+') as f:
            f.write(str(json.dumps(j)) + '\n')
    except OSError as e:
        log.msg("HoneyGPT JSON log write failed: {}".format(e))
