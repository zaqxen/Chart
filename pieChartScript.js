var MakePieChart = function(d,c,t){
	var ctx = c.getContext("2d");
	var Palettes = new Array("#3366CC","#DC3912","#FF9900","#109618","#990099","#3B3EAC","#0099C6","#DD4477","#66AA00","#B82E2E","#316395","#994499","#22AA99","#AAAA11","#6633CC","#E67300","#8B0707","#329262","#5574A6","#3B3EAC");
	//Bright var Palettes = new Array("#008000", "#0000FF", "#800080", "#00FF00", "#FF00FF", "#008080", "#FFFF00", "#808080", "#00FFFF", "#000080", "#800000", "#FF0000", "#808000", "#C0C0C0", "#FF6347", "#FFE4B5"
	//Grayscale var Palettes = new Array("#C8C8C8", "#BDBDBD", "#B2B2B2", "#A7A7A7", "#9C9C9C", "#919191", "#868686", "#7B7B7B", "#707070", "#656565", "#5A5A5A", "#4F4F4F", "#444444", "#393939", "#2E2E2E", "#232323"
	//Excel var Palettes = new Array("#9999FF", "#993366", "#FFFFCC", "#CCFFFF", "#660066", "#FF8080", "#0066CC", "#CCCCFF", "#000080", "#FF00FF", "#FFFF00", "#00FFFF", "#800080", "#800000", "#008080", "#0000FF"
	//Light var Palettes = new Array("#E6E6FA", "#FFF0F5", "#FFDAB9", "#FFFACD", "#FFE4E1", "#F0FFF0", "#F0F8FF", "#F5F5F5", "#FAEBD7", "#E0FFFF"
	//Pastel var Palettes = new Array("#87CEEB", "#32CD32", "#BA55D3", "#F08080", "#4682B4", "#9ACD32", "#40E0D0", "#FF69B4", "#F0E68C", "#D2B48C", "#8FBC8B", "#6495ED", "#DDA0DD", "#5F9EA0", "#FFDAB9", "#FFA07A"
	//EarthTones var Palettes = new Array("#FF8000", "#B8860B", "#C04000", "#6B8E23", "#CD853F", "#C0C000", "#228B22", "#D2691E", "#808000", "#20B2AA", "#F4A460", "#00C000", "#8FBC8B", "#B22222", "#8B4513", "#C00000"
	//SemiTransparent var Palettes = new Array("#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#00FFFF", "#FF00FF", "#AA7814", "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#00FFFF", "#FF00FF", "#AA7814", "#647832", "#285A96"
	//Berry var Palettes = new Array("#8A2BE2", "#BA55D3", "#4169E1", "#C71585", "#0000FF", "#8A2BE2", "#DA70D6", "#7B68EE", "#C000C0", "#0000CD", "#800080"
	//Chocolate var Palettes = new Array("#A0522D", "#D2691E", "#8B0000", "#CD853F", "#A52A2A", "#F4A460", "#8B4513", "#C04000", "#B22222", "#B65C3A"
	//Fire var Palettes = new Array("#FFD700", "#FF0000", "#FF1493", "#DC143C", "#FF8C00", "#FF00FF", "#FFFF00", "#FF4500", "#C71585", "#DDE221"
	//SeaGreen var Palettes = new Array("#2E8B57", "#66CDAA", "#4682B4", "#008B8B", "#5F9EA0", "#3CB371", "#48D1CC", "#B0C4DE", "#8FBC8B", "#87CEEB"
	//BrightPastel var Palettes = new Array("#418CF0", "#FCB441", "#E0400A", "#056492", "#BFBFBF", "#1A3B69", "#FFE382", "#129CDD", "#CA6B4B", "#005CDB", "#F3D288", "#506381", "#F1B9A8", "#E0830A", "#7893BE"

	var entries = [];
	var total = 0;
	Object.keys(d).forEach(function(label) {
		var value = Number(d[label]);
		if (Number.isFinite(value) && value > 0) {
			entries.push({label: label, value: value});
			total += value;
		}
	});

	ctx.save();
	ctx.clearRect(0, 0, c.width, c.height);
	ctx.fillStyle = "rgba(150, 150, 150, 0.1)";
	ctx.fillRect(0, 0, c.width, c.height);
	ctx.textAlign = "center";
	ctx.fillStyle = "black";
	if (t) {
		ctx.font = "bold 12px Arial";
		ctx.fillText(t, c.width / 2, 25);
	}
	if (!total || !Number.isFinite(total)) {
		ctx.fillText("No data", c.width / 2, c.height / 2);
		ctx.restore();
		return;
	}

	var top = t ? 32 : 0;
	var height = c.height - top;
	var plotWidth = Math.min(height, c.width * 0.65);
	var cx = plotWidth / 2;
	var cy = top + height / 2;
	var radius = Math.max(0, cx - 10);
	var turn = 2 * Math.PI;
	var start = 0;
	var cumulative = 0;

	ctx.save();
	ctx.shadowOffsetX = 2;
	ctx.shadowOffsetY = 1;
	ctx.shadowColor = "#333";
	ctx.shadowBlur = 5;
	ctx.beginPath();
	ctx.arc(cx, cy, radius, 0, turn);
	ctx.fill();
	ctx.restore();

	// Keep full precision for angles. Round only the displayed percentage.
	entries.forEach(function(entry, index) {
		cumulative += entry.value;
		var end = -turn * (cumulative / total);
		entry.middle = (start + end) / 2;
		entry.color = Palettes[index % Palettes.length];
		ctx.fillStyle = entry.color;
		ctx.beginPath();
		ctx.moveTo(cx, cy);
		ctx.arc(cx, cy, radius, start, end, true);
		ctx.closePath();
		ctx.fill();
		start = end;
	});

	var rowHeight = Math.min(16, height / entries.length);
	entries.forEach(function(entry, index) {
		var share = entry.value / total;
		var percent = (share * 100).toFixed(1) + "%";
		var y = cy + (index - (entries.length - 1) / 2) * rowHeight;
		ctx.textBaseline = "middle";
		ctx.font = "normal 11px sans-serif";
		ctx.fillStyle = entry.color;
		ctx.fillRect(plotWidth, y - 5, 14, 10);
		ctx.fillStyle = "black";
		ctx.textAlign = "left";
		ctx.fillText(entry.label, plotWidth + 19, y, c.width - plotWidth - 65);
		ctx.textAlign = "right";
		ctx.fillText(percent, c.width - 5, y);

		// Small slices use the legend only to avoid overlapping labels.
		var distance = radius * 0.65;
		if (radius >= 65 && share >= 0.1) {
			ctx.save();
			ctx.fillStyle = "white";
			ctx.shadowColor = "black";
			ctx.shadowBlur = 4;
			ctx.textAlign = "center";
			ctx.fillText(percent, cx + distance * Math.cos(entry.middle),
				cy + distance * Math.sin(entry.middle));
			ctx.restore();
		}
	});
	ctx.restore();
};
