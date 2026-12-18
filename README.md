# Canvas Chart Playground

[Open the live demo](https://zaqxen.github.io/Chart/)

Explore six months of data in four linked charts built with HTML Canvas and plain JavaScript. The dashboard adapts to your screen and draws at your display’s pixel density.

[![Store sales dashboard showing monthly orders, online orders, each month’s share of orders, and online versus in-store sales](Sample_Preview.png)](https://zaqxen.github.io/Chart/)

## Try the playground

1. Choose **Store sales**, **Web traffic**, or **Music streams** from the menu.
2. Select **Randomize** to generate new values for the current example.
3. Select **Edit data** and enter whole numbers from 0 to 9,999. The charts update as you type. Choose **Done** to keep your edits, **Cancel** to undo them, or **Reset example** to restore the original values.

The line chart shows monthly totals. The column chart shows the first series, the doughnut shows each month’s share of the six-month total, and the grouped columns compare both series.

You can switch examples without losing your edits. Reloading the page restores all sample data.

## Run locally

Download or clone the repository and open [index.html](index.html) in a browser. No installation or build step is required.

The dashboard uses [charts.js](js/charts.js) for rendering and [playground.js](js/playground.js) for sample data and controls.

## Standalone charts

To use a single chart independently, choose the [line](lineChartScript.js), [column](barChartScript.js), [grouped column](barChartMultiScript.js), or [pie](pieChartScript.js) script.

### Pie chart

Open [Pie_Chart.html](Pie_Chart.html) for a working example using [pieChartScript.js](pieChartScript.js).

The pie chart now displays each category as a percentage of the total and draws a full circle for a single positive value. Small slices show their percentages in the legend only. If no positive values are available, the chart displays "No data".

## Colour palettes for standalone charts

- Bright ```var Palettes = new Array("#008000", "#0000FF", "#800080", "#00FF00", "#FF00FF", "#008080", "#FFFF00", "#808080", "#00FFFF", "#000080", "#800000", "#FF0000", "#808000", "#C0C0C0", "#FF6347", "#FFE4B5")```  
- Grayscale ```var Palettes = new Array("#C8C8C8", "#BDBDBD", "#B2B2B2", "#A7A7A7", "#9C9C9C", "#919191", "#868686", "#7B7B7B", "#707070", "#656565", "#5A5A5A", "#4F4F4F", "#444444", "#393939", "#2E2E2E", "#232323")```  
- Excel ```var Palettes = new Array("#9999FF", "#993366", "#FFFFCC", "#CCFFFF", "#660066", "#FF8080", "#0066CC", "#CCCCFF", "#000080", "#FF00FF", "#FFFF00", "#00FFFF", "#800080", "#800000", "#008080", "#0000FF")```  
- Light ```var Palettes = new Array("#E6E6FA", "#FFF0F5", "#FFDAB9", "#FFFACD", "#FFE4E1", "#F0FFF0", "#F0F8FF", "#F5F5F5", "#FAEBD7", "#E0FFFF")```  
- Pastel ```var Palettes = new Array("#87CEEB", "#32CD32", "#BA55D3", "#F08080", "#4682B4", "#9ACD32", "#40E0D0", "#FF69B4", "#F0E68C", "#D2B48C", "#8FBC8B", "#6495ED", "#DDA0DD", "#5F9EA0", "#FFDAB9", "#FFA07A")```  
- EarthTones ```var Palettes = new Array("#FF8000", "#B8860B", "#C04000", "#6B8E23", "#CD853F", "#C0C000", "#228B22", "#D2691E", "#808000", "#20B2AA", "#F4A460", "#00C000", "#8FBC8B", "#B22222", "#8B4513", "#C00000")```  
- SemiTransparent ```var Palettes = new Array("#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#00FFFF", "#FF00FF", "#AA7814", "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#00FFFF", "#FF00FF", "#AA7814", "#647832", "#285A96")```  
- Berry ```var Palettes = new Array("#8A2BE2", "#BA55D3", "#4169E1", "#C71585", "#0000FF", "#8A2BE2", "#DA70D6", "#7B68EE", "#C000C0", "#0000CD", "#800080")```  
- Chocolate ```var Palettes = new Array("#A0522D", "#D2691E", "#8B0000", "#CD853F", "#A52A2A", "#F4A460", "#8B4513", "#C04000", "#B22222", "#B65C3A")```  
- Fire ```var Palettes = new Array("#FFD700", "#FF0000", "#FF1493", "#DC143C", "#FF8C00", "#FF00FF", "#FFFF00", "#FF4500", "#C71585", "#DDE221")```  
- SeaGreen ```var Palettes = new Array("#2E8B57", "#66CDAA", "#4682B4", "#008B8B", "#5F9EA0", "#3CB371", "#48D1CC", "#B0C4DE", "#8FBC8B", "#87CEEB")```  
- BrightPastel ```var Palettes = new Array("#418CF0", "#FCB441", "#E0400A", "#056492", "#BFBFBF", "#1A3B69", "#FFE382", "#129CDD", "#CA6B4B", "#005CDB", "#F3D288", "#506381", "#F1B9A8", "#E0830A", "#7893BE")```  
- GoogleChart ```var Palettes = new Array("#3366cc","#dc3912","#ff9900","#109618","#990099","#0099c6","#dd4477","#66aa00","#b82e2e","#316395","#994499","#22aa99","#aaaa11","#6633cc","#e67300","#8b0707","#651067","#329262","#5574a6","#3b3eac","#b77322","#16d620","#b91383","#f4359e","#9c5935","#a9c413","#2a778d","#668d1c","#bea413","#0c5922","#743411")```
___

It is just those times you know you can do it but simply want to copy paste and make few tweaks 😊
