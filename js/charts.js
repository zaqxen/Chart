// Each row holds a category and two values. Draw in CSS pixels.
function drawChart(canvas, type, rows, series) {
    const {width:w, height:h} = canvas.getBoundingClientRect();
    if (!w || !h) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width / w, canvas.height / h);
    const colors = ['#4169ed','#0fae98','#9461e6','#ff905f','#ef6290','#47b7ec'];
    const tau = 2 * Math.PI;
    const text = (s,x,y,align='center',color='#52637e',font='12px') => {
        ctx.fillStyle = color;
        ctx.font = font + ' system-ui';
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillText(s,x,y);
    };
    function dot(x,y,r,color) {
        ctx.beginPath();
        ctx.arc(x,y,r,0,tau);
        ctx.fillStyle = color;
        ctx.fill();
    }
    const totals = rows.map(([,a,b]) => type === 'bar' ? a : a+b);
    if (type === 'pie') {
        const total = totals.reduce((sum,n) => sum+n,0);
        if (!total) return text('No data',w/2,h/2);
        const cx = (w - Math.min(162,w*.46))/2;
        const radius = Math.min(cx-6,h/2-6);
        let start = -Math.PI/2;
        rows.forEach(([label],i) => {
            const share = totals[i]/total;
            const end = start + share*tau;
            if (share) {
                ctx.beginPath();
                ctx.arc(cx,h/2,radius,start,end);
                ctx.arc(cx,h/2,radius*.65,end,start,true);
                ctx.closePath();
                ctx.fillStyle = colors[i];
                ctx.fill();
                ctx.strokeStyle = 'white';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            start = end;
            const y = h/2+(i-(rows.length-1)/2)*29;
            dot(cx*2+8,y,5,colors[i]);
            text(label,cx*2+20,y,'left');
            text((share*100).toFixed(1)+'%',w-2,y,'right','#233354','600 12px');
        });
        text(total.toLocaleString(),cx,h/2-7,'center','#15213a',radius<85?'bold 14px':'bold 20px');
        text('Total',cx,h/2+13);
        return;
    }

    const grouped = type === 'group';
    const left = 46, bottom = h-26, top = grouped ? 40 : 14;
    const step = (w-left-6)/rows.length;
    const x = i => left + (i+.5)*step;
    const peak = Math.max(1,...(grouped ? rows.flatMap(row=>row.slice(1)) : totals));
    const unit = 10 ** Math.floor(Math.log10(peak/4));
    const tick = Math.ceil(peak/4/unit)*unit;
    const y = n => bottom - n/(4*tick)*(bottom-top);
    for (let i=0;i<=4;i++) {
        const n = i*tick;
        text(Number(n.toFixed(2)),left-9,y(n),'right');
        ctx.fillStyle = '#e7ecf4';
        ctx.fillRect(left,y(n),w-left-6,1);
    }
    rows.forEach(([label],i) => text(label,x(i),h-9));
    if (type === 'line') {
        ctx.beginPath();
        totals.forEach((n,i) => ctx.lineTo(x(i),y(n)));
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.lineTo(x(rows.length-1),bottom);
        ctx.lineTo(x(0),bottom);
        const gradient = ctx.createLinearGradient(0,top,0,bottom);
        gradient.addColorStop(0,'#4169ed40');
        gradient.addColorStop(1,'#4169ed03');
        ctx.fillStyle = gradient;
        ctx.fill();
        totals.forEach((n,i) => {
            dot(x(i),y(n),6,colors[0]);
            dot(x(i),y(n),3,'white');
        });
        return;
    }
    if (grouped) series.forEach((name,i) => {
        dot(left+i*105,10,5,colors[i+2]);
        text(name,left+i*105+10,10,'left');
    });
    const width = Math.min(step*.56,54);
    rows.forEach((row,i) => {
        const values = grouped ? row.slice(1) : [totals[i]];
        values.forEach((n,j) => {
            const size = grouped ? (width-3)/2 : width;
            ctx.fillStyle = colors[grouped ? j+2 : 1];
            ctx.beginPath();
            ctx.roundRect(x(i)-width/2+j*(size+3),y(n),size,bottom-y(n),[4,4,0,0]);
            ctx.fill();
        });
    });
}
