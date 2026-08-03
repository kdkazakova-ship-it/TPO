/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 527.0, "minX": 0.0, "maxY": 712.0, "series": [{"data": [[0.0, 527.0], [0.1, 527.0], [0.2, 527.0], [0.3, 527.0], [0.4, 529.0], [0.5, 529.0], [0.6, 530.0], [0.7, 530.0], [0.8, 531.0], [0.9, 531.0], [1.0, 532.0], [1.1, 532.0], [1.2, 532.0], [1.3, 532.0], [1.4, 533.0], [1.5, 533.0], [1.6, 534.0], [1.7, 534.0], [1.8, 535.0], [1.9, 535.0], [2.0, 535.0], [2.1, 537.0], [2.2, 537.0], [2.3, 539.0], [2.4, 539.0], [2.5, 539.0], [2.6, 539.0], [2.7, 539.0], [2.8, 539.0], [2.9, 539.0], [3.0, 539.0], [3.1, 539.0], [3.2, 539.0], [3.3, 539.0], [3.4, 539.0], [3.5, 539.0], [3.6, 539.0], [3.7, 540.0], [3.8, 540.0], [3.9, 540.0], [4.0, 540.0], [4.1, 540.0], [4.2, 540.0], [4.3, 540.0], [4.4, 540.0], [4.5, 540.0], [4.6, 540.0], [4.7, 540.0], [4.8, 540.0], [4.9, 540.0], [5.0, 540.0], [5.1, 540.0], [5.2, 540.0], [5.3, 540.0], [5.4, 540.0], [5.5, 540.0], [5.6, 540.0], [5.7, 540.0], [5.8, 540.0], [5.9, 541.0], [6.0, 541.0], [6.1, 541.0], [6.2, 541.0], [6.3, 541.0], [6.4, 541.0], [6.5, 541.0], [6.6, 541.0], [6.7, 541.0], [6.8, 541.0], [6.9, 541.0], [7.0, 541.0], [7.1, 541.0], [7.2, 541.0], [7.3, 541.0], [7.4, 541.0], [7.5, 541.0], [7.6, 541.0], [7.7, 541.0], [7.8, 541.0], [7.9, 541.0], [8.0, 541.0], [8.1, 541.0], [8.2, 541.0], [8.3, 541.0], [8.4, 541.0], [8.5, 541.0], [8.6, 541.0], [8.7, 541.0], [8.8, 541.0], [8.9, 541.0], [9.0, 541.0], [9.1, 541.0], [9.2, 541.0], [9.3, 541.0], [9.4, 541.0], [9.5, 541.0], [9.6, 541.0], [9.7, 541.0], [9.8, 541.0], [9.9, 541.0], [10.0, 541.0], [10.1, 541.0], [10.2, 541.0], [10.3, 541.0], [10.4, 541.0], [10.5, 541.0], [10.6, 541.0], [10.7, 541.0], [10.8, 541.0], [10.9, 541.0], [11.0, 541.0], [11.1, 541.0], [11.2, 541.0], [11.3, 541.0], [11.4, 541.0], [11.5, 541.0], [11.6, 541.0], [11.7, 541.0], [11.8, 541.0], [11.9, 541.0], [12.0, 541.0], [12.1, 541.0], [12.2, 541.0], [12.3, 541.0], [12.4, 541.0], [12.5, 541.0], [12.6, 541.0], [12.7, 541.0], [12.8, 542.0], [12.9, 542.0], [13.0, 542.0], [13.1, 542.0], [13.2, 542.0], [13.3, 542.0], [13.4, 542.0], [13.5, 542.0], [13.6, 542.0], [13.7, 542.0], [13.8, 542.0], [13.9, 542.0], [14.0, 542.0], [14.1, 542.0], [14.2, 542.0], [14.3, 542.0], [14.4, 542.0], [14.5, 542.0], [14.6, 542.0], [14.7, 542.0], [14.8, 542.0], [14.9, 542.0], [15.0, 542.0], [15.1, 542.0], [15.2, 542.0], [15.3, 542.0], [15.4, 542.0], [15.5, 542.0], [15.6, 542.0], [15.7, 542.0], [15.8, 542.0], [15.9, 542.0], [16.0, 542.0], [16.1, 542.0], [16.2, 542.0], [16.3, 542.0], [16.4, 542.0], [16.5, 542.0], [16.6, 542.0], [16.7, 542.0], [16.8, 542.0], [16.9, 542.0], [17.0, 542.0], [17.1, 542.0], [17.2, 542.0], [17.3, 542.0], [17.4, 542.0], [17.5, 542.0], [17.6, 542.0], [17.7, 542.0], [17.8, 542.0], [17.9, 542.0], [18.0, 542.0], [18.1, 542.0], [18.2, 542.0], [18.3, 543.0], [18.4, 543.0], [18.5, 543.0], [18.6, 543.0], [18.7, 543.0], [18.8, 543.0], [18.9, 543.0], [19.0, 543.0], [19.1, 543.0], [19.2, 543.0], [19.3, 543.0], [19.4, 543.0], [19.5, 543.0], [19.6, 543.0], [19.7, 543.0], [19.8, 543.0], [19.9, 543.0], [20.0, 543.0], [20.1, 543.0], [20.2, 543.0], [20.3, 543.0], [20.4, 543.0], [20.5, 543.0], [20.6, 543.0], [20.7, 543.0], [20.8, 543.0], [20.9, 543.0], [21.0, 543.0], [21.1, 543.0], [21.2, 543.0], [21.3, 543.0], [21.4, 543.0], [21.5, 543.0], [21.6, 543.0], [21.7, 543.0], [21.8, 543.0], [21.9, 543.0], [22.0, 543.0], [22.1, 543.0], [22.2, 543.0], [22.3, 543.0], [22.4, 543.0], [22.5, 543.0], [22.6, 543.0], [22.7, 543.0], [22.8, 543.0], [22.9, 543.0], [23.0, 543.0], [23.1, 544.0], [23.2, 544.0], [23.3, 544.0], [23.4, 544.0], [23.5, 544.0], [23.6, 544.0], [23.7, 544.0], [23.8, 544.0], [23.9, 544.0], [24.0, 544.0], [24.1, 544.0], [24.2, 544.0], [24.3, 544.0], [24.4, 544.0], [24.5, 544.0], [24.6, 544.0], [24.7, 544.0], [24.8, 544.0], [24.9, 544.0], [25.0, 544.0], [25.1, 544.0], [25.2, 544.0], [25.3, 544.0], [25.4, 544.0], [25.5, 544.0], [25.6, 544.0], [25.7, 544.0], [25.8, 544.0], [25.9, 544.0], [26.0, 544.0], [26.1, 544.0], [26.2, 544.0], [26.3, 544.0], [26.4, 544.0], [26.5, 544.0], [26.6, 544.0], [26.7, 544.0], [26.8, 544.0], [26.9, 544.0], [27.0, 544.0], [27.1, 544.0], [27.2, 544.0], [27.3, 544.0], [27.4, 545.0], [27.5, 545.0], [27.6, 545.0], [27.7, 545.0], [27.8, 545.0], [27.9, 545.0], [28.0, 545.0], [28.1, 545.0], [28.2, 545.0], [28.3, 545.0], [28.4, 545.0], [28.5, 545.0], [28.6, 545.0], [28.7, 545.0], [28.8, 545.0], [28.9, 545.0], [29.0, 545.0], [29.1, 545.0], [29.2, 545.0], [29.3, 545.0], [29.4, 545.0], [29.5, 545.0], [29.6, 545.0], [29.7, 545.0], [29.8, 545.0], [29.9, 545.0], [30.0, 545.0], [30.1, 545.0], [30.2, 545.0], [30.3, 545.0], [30.4, 545.0], [30.5, 545.0], [30.6, 545.0], [30.7, 545.0], [30.8, 546.0], [30.9, 546.0], [31.0, 546.0], [31.1, 546.0], [31.2, 546.0], [31.3, 546.0], [31.4, 546.0], [31.5, 546.0], [31.6, 546.0], [31.7, 546.0], [31.8, 546.0], [31.9, 546.0], [32.0, 546.0], [32.1, 546.0], [32.2, 546.0], [32.3, 546.0], [32.4, 546.0], [32.5, 546.0], [32.6, 546.0], [32.7, 547.0], [32.8, 547.0], [32.9, 547.0], [33.0, 547.0], [33.1, 547.0], [33.2, 547.0], [33.3, 547.0], [33.4, 547.0], [33.5, 547.0], [33.6, 547.0], [33.7, 547.0], [33.8, 547.0], [33.9, 547.0], [34.0, 547.0], [34.1, 547.0], [34.2, 547.0], [34.3, 547.0], [34.4, 547.0], [34.5, 547.0], [34.6, 547.0], [34.7, 547.0], [34.8, 547.0], [34.9, 547.0], [35.0, 547.0], [35.1, 547.0], [35.2, 547.0], [35.3, 547.0], [35.4, 547.0], [35.5, 547.0], [35.6, 547.0], [35.7, 547.0], [35.8, 548.0], [35.9, 548.0], [36.0, 548.0], [36.1, 548.0], [36.2, 548.0], [36.3, 548.0], [36.4, 548.0], [36.5, 548.0], [36.6, 548.0], [36.7, 548.0], [36.8, 548.0], [36.9, 548.0], [37.0, 548.0], [37.1, 548.0], [37.2, 548.0], [37.3, 548.0], [37.4, 548.0], [37.5, 548.0], [37.6, 548.0], [37.7, 548.0], [37.8, 548.0], [37.9, 548.0], [38.0, 548.0], [38.1, 548.0], [38.2, 548.0], [38.3, 548.0], [38.4, 548.0], [38.5, 548.0], [38.6, 549.0], [38.7, 549.0], [38.8, 549.0], [38.9, 549.0], [39.0, 549.0], [39.1, 549.0], [39.2, 549.0], [39.3, 549.0], [39.4, 549.0], [39.5, 549.0], [39.6, 549.0], [39.7, 549.0], [39.8, 549.0], [39.9, 549.0], [40.0, 549.0], [40.1, 549.0], [40.2, 549.0], [40.3, 549.0], [40.4, 549.0], [40.5, 549.0], [40.6, 549.0], [40.7, 549.0], [40.8, 549.0], [40.9, 549.0], [41.0, 549.0], [41.1, 549.0], [41.2, 549.0], [41.3, 549.0], [41.4, 549.0], [41.5, 549.0], [41.6, 549.0], [41.7, 549.0], [41.8, 549.0], [41.9, 549.0], [42.0, 549.0], [42.1, 549.0], [42.2, 549.0], [42.3, 549.0], [42.4, 549.0], [42.5, 549.0], [42.6, 549.0], [42.7, 549.0], [42.8, 550.0], [42.9, 550.0], [43.0, 550.0], [43.1, 550.0], [43.2, 550.0], [43.3, 550.0], [43.4, 550.0], [43.5, 550.0], [43.6, 550.0], [43.7, 550.0], [43.8, 550.0], [43.9, 550.0], [44.0, 550.0], [44.1, 550.0], [44.2, 550.0], [44.3, 550.0], [44.4, 550.0], [44.5, 550.0], [44.6, 550.0], [44.7, 550.0], [44.8, 550.0], [44.9, 550.0], [45.0, 550.0], [45.1, 550.0], [45.2, 550.0], [45.3, 551.0], [45.4, 551.0], [45.5, 551.0], [45.6, 551.0], [45.7, 551.0], [45.8, 551.0], [45.9, 551.0], [46.0, 551.0], [46.1, 551.0], [46.2, 551.0], [46.3, 551.0], [46.4, 551.0], [46.5, 551.0], [46.6, 551.0], [46.7, 551.0], [46.8, 551.0], [46.9, 551.0], [47.0, 551.0], [47.1, 551.0], [47.2, 551.0], [47.3, 551.0], [47.4, 551.0], [47.5, 551.0], [47.6, 551.0], [47.7, 551.0], [47.8, 552.0], [47.9, 552.0], [48.0, 552.0], [48.1, 552.0], [48.2, 552.0], [48.3, 552.0], [48.4, 552.0], [48.5, 552.0], [48.6, 552.0], [48.7, 552.0], [48.8, 552.0], [48.9, 552.0], [49.0, 552.0], [49.1, 552.0], [49.2, 552.0], [49.3, 552.0], [49.4, 552.0], [49.5, 552.0], [49.6, 552.0], [49.7, 553.0], [49.8, 553.0], [49.9, 553.0], [50.0, 553.0], [50.1, 553.0], [50.2, 553.0], [50.3, 553.0], [50.4, 553.0], [50.5, 553.0], [50.6, 553.0], [50.7, 553.0], [50.8, 553.0], [50.9, 553.0], [51.0, 553.0], [51.1, 553.0], [51.2, 553.0], [51.3, 553.0], [51.4, 553.0], [51.5, 553.0], [51.6, 554.0], [51.7, 554.0], [51.8, 554.0], [51.9, 554.0], [52.0, 554.0], [52.1, 554.0], [52.2, 554.0], [52.3, 554.0], [52.4, 554.0], [52.5, 554.0], [52.6, 554.0], [52.7, 554.0], [52.8, 554.0], [52.9, 555.0], [53.0, 555.0], [53.1, 555.0], [53.2, 555.0], [53.3, 555.0], [53.4, 555.0], [53.5, 555.0], [53.6, 555.0], [53.7, 555.0], [53.8, 555.0], [53.9, 555.0], [54.0, 556.0], [54.1, 556.0], [54.2, 556.0], [54.3, 556.0], [54.4, 556.0], [54.5, 556.0], [54.6, 556.0], [54.7, 556.0], [54.8, 556.0], [54.9, 556.0], [55.0, 556.0], [55.1, 556.0], [55.2, 556.0], [55.3, 556.0], [55.4, 556.0], [55.5, 556.0], [55.6, 557.0], [55.7, 557.0], [55.8, 557.0], [55.9, 557.0], [56.0, 557.0], [56.1, 557.0], [56.2, 557.0], [56.3, 557.0], [56.4, 557.0], [56.5, 557.0], [56.6, 557.0], [56.7, 557.0], [56.8, 557.0], [56.9, 557.0], [57.0, 557.0], [57.1, 557.0], [57.2, 557.0], [57.3, 557.0], [57.4, 557.0], [57.5, 557.0], [57.6, 557.0], [57.7, 557.0], [57.8, 557.0], [57.9, 557.0], [58.0, 557.0], [58.1, 557.0], [58.2, 558.0], [58.3, 558.0], [58.4, 558.0], [58.5, 558.0], [58.6, 558.0], [58.7, 558.0], [58.8, 558.0], [58.9, 558.0], [59.0, 558.0], [59.1, 558.0], [59.2, 558.0], [59.3, 558.0], [59.4, 558.0], [59.5, 558.0], [59.6, 558.0], [59.7, 558.0], [59.8, 558.0], [59.9, 559.0], [60.0, 559.0], [60.1, 559.0], [60.2, 559.0], [60.3, 559.0], [60.4, 559.0], [60.5, 559.0], [60.6, 559.0], [60.7, 559.0], [60.8, 559.0], [60.9, 559.0], [61.0, 559.0], [61.1, 559.0], [61.2, 559.0], [61.3, 559.0], [61.4, 559.0], [61.5, 559.0], [61.6, 559.0], [61.7, 559.0], [61.8, 559.0], [61.9, 559.0], [62.0, 559.0], [62.1, 559.0], [62.2, 559.0], [62.3, 559.0], [62.4, 559.0], [62.5, 559.0], [62.6, 559.0], [62.7, 559.0], [62.8, 559.0], [62.9, 559.0], [63.0, 559.0], [63.1, 559.0], [63.2, 559.0], [63.3, 559.0], [63.4, 560.0], [63.5, 560.0], [63.6, 560.0], [63.7, 560.0], [63.8, 560.0], [63.9, 560.0], [64.0, 560.0], [64.1, 560.0], [64.2, 560.0], [64.3, 560.0], [64.4, 560.0], [64.5, 560.0], [64.6, 560.0], [64.7, 560.0], [64.8, 560.0], [64.9, 560.0], [65.0, 560.0], [65.1, 560.0], [65.2, 560.0], [65.3, 560.0], [65.4, 561.0], [65.5, 561.0], [65.6, 561.0], [65.7, 561.0], [65.8, 561.0], [65.9, 561.0], [66.0, 561.0], [66.1, 561.0], [66.2, 561.0], [66.3, 561.0], [66.4, 561.0], [66.5, 561.0], [66.6, 561.0], [66.7, 561.0], [66.8, 561.0], [66.9, 561.0], [67.0, 561.0], [67.1, 561.0], [67.2, 561.0], [67.3, 561.0], [67.4, 562.0], [67.5, 562.0], [67.6, 562.0], [67.7, 562.0], [67.8, 562.0], [67.9, 562.0], [68.0, 562.0], [68.1, 562.0], [68.2, 562.0], [68.3, 562.0], [68.4, 562.0], [68.5, 562.0], [68.6, 562.0], [68.7, 562.0], [68.8, 562.0], [68.9, 562.0], [69.0, 562.0], [69.1, 562.0], [69.2, 562.0], [69.3, 562.0], [69.4, 562.0], [69.5, 562.0], [69.6, 562.0], [69.7, 562.0], [69.8, 562.0], [69.9, 562.0], [70.0, 563.0], [70.1, 563.0], [70.2, 563.0], [70.3, 563.0], [70.4, 563.0], [70.5, 563.0], [70.6, 563.0], [70.7, 563.0], [70.8, 563.0], [70.9, 563.0], [71.0, 563.0], [71.1, 563.0], [71.2, 563.0], [71.3, 563.0], [71.4, 563.0], [71.5, 563.0], [71.6, 563.0], [71.7, 564.0], [71.8, 564.0], [71.9, 564.0], [72.0, 564.0], [72.1, 564.0], [72.2, 564.0], [72.3, 564.0], [72.4, 564.0], [72.5, 564.0], [72.6, 564.0], [72.7, 564.0], [72.8, 564.0], [72.9, 564.0], [73.0, 564.0], [73.1, 564.0], [73.2, 564.0], [73.3, 564.0], [73.4, 564.0], [73.5, 564.0], [73.6, 564.0], [73.7, 564.0], [73.8, 564.0], [73.9, 564.0], [74.0, 564.0], [74.1, 564.0], [74.2, 564.0], [74.3, 564.0], [74.4, 564.0], [74.5, 564.0], [74.6, 564.0], [74.7, 564.0], [74.8, 564.0], [74.9, 564.0], [75.0, 564.0], [75.1, 564.0], [75.2, 564.0], [75.3, 564.0], [75.4, 564.0], [75.5, 565.0], [75.6, 565.0], [75.7, 565.0], [75.8, 565.0], [75.9, 565.0], [76.0, 565.0], [76.1, 565.0], [76.2, 565.0], [76.3, 565.0], [76.4, 565.0], [76.5, 565.0], [76.6, 565.0], [76.7, 565.0], [76.8, 565.0], [76.9, 565.0], [77.0, 565.0], [77.1, 565.0], [77.2, 565.0], [77.3, 565.0], [77.4, 566.0], [77.5, 566.0], [77.6, 566.0], [77.7, 566.0], [77.8, 566.0], [77.9, 566.0], [78.0, 566.0], [78.1, 566.0], [78.2, 566.0], [78.3, 566.0], [78.4, 566.0], [78.5, 566.0], [78.6, 566.0], [78.7, 566.0], [78.8, 566.0], [78.9, 566.0], [79.0, 566.0], [79.1, 566.0], [79.2, 566.0], [79.3, 566.0], [79.4, 566.0], [79.5, 566.0], [79.6, 566.0], [79.7, 566.0], [79.8, 566.0], [79.9, 566.0], [80.0, 566.0], [80.1, 567.0], [80.2, 567.0], [80.3, 567.0], [80.4, 567.0], [80.5, 567.0], [80.6, 567.0], [80.7, 567.0], [80.8, 567.0], [80.9, 567.0], [81.0, 567.0], [81.1, 567.0], [81.2, 567.0], [81.3, 567.0], [81.4, 567.0], [81.5, 567.0], [81.6, 567.0], [81.7, 567.0], [81.8, 567.0], [81.9, 567.0], [82.0, 568.0], [82.1, 568.0], [82.2, 568.0], [82.3, 568.0], [82.4, 568.0], [82.5, 568.0], [82.6, 568.0], [82.7, 569.0], [82.8, 569.0], [82.9, 569.0], [83.0, 569.0], [83.1, 569.0], [83.2, 569.0], [83.3, 569.0], [83.4, 569.0], [83.5, 570.0], [83.6, 570.0], [83.7, 570.0], [83.8, 570.0], [83.9, 570.0], [84.0, 570.0], [84.1, 570.0], [84.2, 570.0], [84.3, 570.0], [84.4, 570.0], [84.5, 571.0], [84.6, 571.0], [84.7, 571.0], [84.8, 572.0], [84.9, 572.0], [85.0, 572.0], [85.1, 572.0], [85.2, 572.0], [85.3, 572.0], [85.4, 572.0], [85.5, 572.0], [85.6, 573.0], [85.7, 573.0], [85.8, 573.0], [85.9, 573.0], [86.0, 573.0], [86.1, 573.0], [86.2, 573.0], [86.3, 573.0], [86.4, 574.0], [86.5, 574.0], [86.6, 574.0], [86.7, 575.0], [86.8, 575.0], [86.9, 575.0], [87.0, 575.0], [87.1, 575.0], [87.2, 575.0], [87.3, 575.0], [87.4, 575.0], [87.5, 576.0], [87.6, 576.0], [87.7, 576.0], [87.8, 576.0], [87.9, 577.0], [88.0, 577.0], [88.1, 577.0], [88.2, 577.0], [88.3, 578.0], [88.4, 578.0], [88.5, 579.0], [88.6, 579.0], [88.7, 579.0], [88.8, 581.0], [88.9, 581.0], [89.0, 581.0], [89.1, 581.0], [89.2, 581.0], [89.3, 581.0], [89.4, 583.0], [89.5, 583.0], [89.6, 583.0], [89.7, 583.0], [89.8, 583.0], [89.9, 583.0], [90.0, 584.0], [90.1, 584.0], [90.2, 585.0], [90.3, 585.0], [90.4, 586.0], [90.5, 588.0], [90.6, 588.0], [90.7, 589.0], [90.8, 589.0], [90.9, 589.0], [91.0, 589.0], [91.1, 591.0], [91.2, 591.0], [91.3, 592.0], [91.4, 592.0], [91.5, 593.0], [91.6, 593.0], [91.7, 593.0], [91.8, 593.0], [91.9, 594.0], [92.0, 594.0], [92.1, 594.0], [92.2, 594.0], [92.3, 597.0], [92.4, 597.0], [92.5, 597.0], [92.6, 599.0], [92.7, 599.0], [92.8, 599.0], [92.9, 599.0], [93.0, 602.0], [93.1, 602.0], [93.2, 605.0], [93.3, 605.0], [93.4, 606.0], [93.5, 606.0], [93.6, 609.0], [93.7, 609.0], [93.8, 609.0], [93.9, 609.0], [94.0, 611.0], [94.1, 611.0], [94.2, 612.0], [94.3, 613.0], [94.4, 613.0], [94.5, 614.0], [94.6, 614.0], [94.7, 615.0], [94.8, 615.0], [94.9, 615.0], [95.0, 615.0], [95.1, 615.0], [95.2, 615.0], [95.3, 616.0], [95.4, 616.0], [95.5, 616.0], [95.6, 616.0], [95.7, 621.0], [95.8, 621.0], [95.9, 623.0], [96.0, 623.0], [96.1, 624.0], [96.2, 624.0], [96.3, 624.0], [96.4, 624.0], [96.5, 624.0], [96.6, 624.0], [96.7, 624.0], [96.8, 625.0], [96.9, 625.0], [97.0, 625.0], [97.1, 625.0], [97.2, 626.0], [97.3, 626.0], [97.4, 626.0], [97.5, 626.0], [97.6, 626.0], [97.7, 626.0], [97.8, 629.0], [97.9, 629.0], [98.0, 632.0], [98.1, 635.0], [98.2, 635.0], [98.3, 635.0], [98.4, 635.0], [98.5, 642.0], [98.6, 642.0], [98.7, 643.0], [98.8, 643.0], [98.9, 648.0], [99.0, 648.0], [99.1, 649.0], [99.2, 649.0], [99.3, 650.0], [99.4, 650.0], [99.5, 651.0], [99.6, 651.0], [99.7, 694.0], [99.8, 694.0], [99.9, 712.0]], "isOverall": false, "label": "GET / config=3", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 500.0, "maxY": 489.0, "series": [{"data": [[600.0, 36.0], [700.0, 1.0], [500.0, 489.0]], "isOverall": false, "label": "GET / config=3", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 700.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 526.0, "minX": 1.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 526.0, "series": [{"data": [], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 526.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.77878166E12, "maxY": 12.67049808429119, "series": [{"data": [[1.77878178E12, 12.67049808429119], [1.77878166E12, 1.0], [1.77878172E12, 11.859848484848493]], "isOverall": false, "label": "HTTP workload", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878178E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 541.0, "minX": 1.0, "maxY": 582.4285714285714, "series": [{"data": [[2.0, 548.3333333333334], [8.0, 549.4], [9.0, 549.125], [10.0, 582.4285714285714], [11.0, 555.0], [3.0, 548.7142857142858], [12.0, 562.5], [13.0, 560.2450765864324], [1.0, 569.5], [4.0, 541.4], [5.0, 548.8333333333334], [6.0, 541.0], [7.0, 541.6]], "isOverall": false, "label": "GET / config=3", "isController": false}, {"data": [[12.241444866920137, 559.2851711026619]], "isOverall": false, "label": "GET / config=3-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 13.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2.65, "minX": 1.77878166E12, "maxY": 1016.4, "series": [{"data": [[1.77878178E12, 1004.85], [1.77878166E12, 3.85], [1.77878172E12, 1016.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77878178E12, 691.65], [1.77878166E12, 2.65], [1.77878172E12, 699.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878178E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 559.1136363636366, "minX": 1.77878166E12, "maxY": 572.0, "series": [{"data": [[1.77878178E12, 559.4099616858242], [1.77878166E12, 572.0], [1.77878172E12, 559.1136363636366]], "isOverall": false, "label": "GET / config=3", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878178E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 558.9962121212119, "minX": 1.77878166E12, "maxY": 568.0, "series": [{"data": [[1.77878178E12, 559.3295019157088], [1.77878166E12, 568.0], [1.77878172E12, 558.9962121212119]], "isOverall": false, "label": "GET / config=3", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878178E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.05681818181818185, "minX": 1.77878166E12, "maxY": 14.0, "series": [{"data": [[1.77878178E12, 0.09195402298850586], [1.77878166E12, 14.0], [1.77878172E12, 0.05681818181818185]], "isOverall": false, "label": "GET / config=3", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878178E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 527.0, "minX": 1.77878166E12, "maxY": 712.0, "series": [{"data": [[1.77878178E12, 651.0], [1.77878166E12, 572.0], [1.77878172E12, 712.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77878178E12, 539.0], [1.77878166E12, 572.0], [1.77878172E12, 527.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77878178E12, 585.8], [1.77878166E12, 572.0], [1.77878172E12, 582.5]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77878178E12, 638.04], [1.77878166E12, 572.0], [1.77878172E12, 665.400000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77878178E12, 554.0], [1.77878166E12, 572.0], [1.77878172E12, 551.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.77878178E12, 612.9], [1.77878166E12, 572.0], [1.77878172E12, 615.75]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878178E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 549.0, "minX": 1.0, "maxY": 572.0, "series": [{"data": [[1.0, 572.0], [4.0, 555.5], [2.0, 563.5], [5.0, 549.0], [3.0, 555.5], [6.0, 549.0], [7.0, 561.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 7.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 549.0, "minX": 1.0, "maxY": 568.0, "series": [{"data": [[1.0, 568.0], [4.0, 555.5], [2.0, 563.5], [5.0, 549.0], [3.0, 555.5], [6.0, 549.0], [7.0, 561.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 7.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77878166E12, "maxY": 4.466666666666667, "series": [{"data": [[1.77878178E12, 4.266666666666667], [1.77878166E12, 0.03333333333333333], [1.77878172E12, 4.466666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878178E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77878166E12, "maxY": 4.4, "series": [{"data": [[1.77878178E12, 4.35], [1.77878166E12, 0.016666666666666666], [1.77878172E12, 4.4]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878178E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77878166E12, "maxY": 4.4, "series": [{"data": [[1.77878178E12, 4.35], [1.77878166E12, 0.016666666666666666], [1.77878172E12, 4.4]], "isOverall": false, "label": "GET / config=3-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878178E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.77878166E12, "maxY": 4.4, "series": [{"data": [[1.77878178E12, 4.35], [1.77878166E12, 0.016666666666666666], [1.77878172E12, 4.4]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878178E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 10800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

