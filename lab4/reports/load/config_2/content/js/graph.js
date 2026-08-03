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
        data: {"result": {"minY": 921.0, "minX": 0.0, "maxY": 1297.0, "series": [{"data": [[0.0, 921.0], [0.1, 921.0], [0.2, 923.0], [0.3, 923.0], [0.4, 923.0], [0.5, 923.0], [0.6, 924.0], [0.7, 924.0], [0.8, 924.0], [0.9, 924.0], [1.0, 924.0], [1.1, 924.0], [1.2, 929.0], [1.3, 929.0], [1.4, 932.0], [1.5, 932.0], [1.6, 936.0], [1.7, 936.0], [1.8, 936.0], [1.9, 936.0], [2.0, 936.0], [2.1, 936.0], [2.2, 936.0], [2.3, 936.0], [2.4, 936.0], [2.5, 937.0], [2.6, 937.0], [2.7, 937.0], [2.8, 937.0], [2.9, 939.0], [3.0, 939.0], [3.1, 939.0], [3.2, 939.0], [3.3, 939.0], [3.4, 939.0], [3.5, 940.0], [3.6, 940.0], [3.7, 940.0], [3.8, 940.0], [3.9, 940.0], [4.0, 940.0], [4.1, 940.0], [4.2, 940.0], [4.3, 940.0], [4.4, 940.0], [4.5, 940.0], [4.6, 940.0], [4.7, 940.0], [4.8, 940.0], [4.9, 940.0], [5.0, 940.0], [5.1, 940.0], [5.2, 940.0], [5.3, 940.0], [5.4, 940.0], [5.5, 940.0], [5.6, 940.0], [5.7, 940.0], [5.8, 940.0], [5.9, 940.0], [6.0, 940.0], [6.1, 940.0], [6.2, 940.0], [6.3, 940.0], [6.4, 940.0], [6.5, 940.0], [6.6, 940.0], [6.7, 940.0], [6.8, 941.0], [6.9, 941.0], [7.0, 941.0], [7.1, 941.0], [7.2, 941.0], [7.3, 941.0], [7.4, 941.0], [7.5, 941.0], [7.6, 941.0], [7.7, 941.0], [7.8, 941.0], [7.9, 941.0], [8.0, 941.0], [8.1, 941.0], [8.2, 941.0], [8.3, 941.0], [8.4, 941.0], [8.5, 941.0], [8.6, 941.0], [8.7, 941.0], [8.8, 941.0], [8.9, 941.0], [9.0, 941.0], [9.1, 941.0], [9.2, 941.0], [9.3, 941.0], [9.4, 941.0], [9.5, 941.0], [9.6, 941.0], [9.7, 941.0], [9.8, 941.0], [9.9, 941.0], [10.0, 941.0], [10.1, 941.0], [10.2, 941.0], [10.3, 941.0], [10.4, 941.0], [10.5, 941.0], [10.6, 941.0], [10.7, 941.0], [10.8, 941.0], [10.9, 941.0], [11.0, 941.0], [11.1, 941.0], [11.2, 941.0], [11.3, 941.0], [11.4, 941.0], [11.5, 941.0], [11.6, 941.0], [11.7, 941.0], [11.8, 941.0], [11.9, 941.0], [12.0, 941.0], [12.1, 941.0], [12.2, 941.0], [12.3, 941.0], [12.4, 941.0], [12.5, 941.0], [12.6, 941.0], [12.7, 941.0], [12.8, 941.0], [12.9, 941.0], [13.0, 941.0], [13.1, 941.0], [13.2, 941.0], [13.3, 942.0], [13.4, 942.0], [13.5, 942.0], [13.6, 942.0], [13.7, 942.0], [13.8, 942.0], [13.9, 942.0], [14.0, 942.0], [14.1, 942.0], [14.2, 942.0], [14.3, 942.0], [14.4, 942.0], [14.5, 942.0], [14.6, 942.0], [14.7, 942.0], [14.8, 942.0], [14.9, 942.0], [15.0, 942.0], [15.1, 942.0], [15.2, 942.0], [15.3, 942.0], [15.4, 942.0], [15.5, 942.0], [15.6, 942.0], [15.7, 942.0], [15.8, 942.0], [15.9, 942.0], [16.0, 942.0], [16.1, 942.0], [16.2, 942.0], [16.3, 942.0], [16.4, 942.0], [16.5, 942.0], [16.6, 942.0], [16.7, 942.0], [16.8, 942.0], [16.9, 942.0], [17.0, 942.0], [17.1, 942.0], [17.2, 942.0], [17.3, 942.0], [17.4, 942.0], [17.5, 942.0], [17.6, 942.0], [17.7, 942.0], [17.8, 942.0], [17.9, 942.0], [18.0, 942.0], [18.1, 942.0], [18.2, 942.0], [18.3, 942.0], [18.4, 942.0], [18.5, 943.0], [18.6, 943.0], [18.7, 943.0], [18.8, 943.0], [18.9, 943.0], [19.0, 943.0], [19.1, 943.0], [19.2, 943.0], [19.3, 943.0], [19.4, 943.0], [19.5, 943.0], [19.6, 943.0], [19.7, 943.0], [19.8, 943.0], [19.9, 943.0], [20.0, 943.0], [20.1, 943.0], [20.2, 944.0], [20.3, 944.0], [20.4, 944.0], [20.5, 944.0], [20.6, 944.0], [20.7, 944.0], [20.8, 944.0], [20.9, 944.0], [21.0, 944.0], [21.1, 944.0], [21.2, 944.0], [21.3, 944.0], [21.4, 944.0], [21.5, 944.0], [21.6, 944.0], [21.7, 944.0], [21.8, 944.0], [21.9, 944.0], [22.0, 944.0], [22.1, 944.0], [22.2, 944.0], [22.3, 944.0], [22.4, 944.0], [22.5, 944.0], [22.6, 944.0], [22.7, 944.0], [22.8, 944.0], [22.9, 944.0], [23.0, 944.0], [23.1, 945.0], [23.2, 945.0], [23.3, 945.0], [23.4, 945.0], [23.5, 945.0], [23.6, 945.0], [23.7, 945.0], [23.8, 945.0], [23.9, 945.0], [24.0, 945.0], [24.1, 945.0], [24.2, 945.0], [24.3, 945.0], [24.4, 945.0], [24.5, 945.0], [24.6, 945.0], [24.7, 945.0], [24.8, 945.0], [24.9, 945.0], [25.0, 945.0], [25.1, 945.0], [25.2, 945.0], [25.3, 945.0], [25.4, 945.0], [25.5, 945.0], [25.6, 945.0], [25.7, 945.0], [25.8, 945.0], [25.9, 945.0], [26.0, 946.0], [26.1, 946.0], [26.2, 946.0], [26.3, 946.0], [26.4, 946.0], [26.5, 946.0], [26.6, 946.0], [26.7, 946.0], [26.8, 946.0], [26.9, 946.0], [27.0, 946.0], [27.1, 946.0], [27.2, 946.0], [27.3, 946.0], [27.4, 946.0], [27.5, 946.0], [27.6, 946.0], [27.7, 946.0], [27.8, 946.0], [27.9, 946.0], [28.0, 946.0], [28.1, 946.0], [28.2, 946.0], [28.3, 946.0], [28.4, 946.0], [28.5, 946.0], [28.6, 946.0], [28.7, 946.0], [28.8, 946.0], [28.9, 946.0], [29.0, 946.0], [29.1, 946.0], [29.2, 946.0], [29.3, 946.0], [29.4, 947.0], [29.5, 947.0], [29.6, 947.0], [29.7, 947.0], [29.8, 947.0], [29.9, 947.0], [30.0, 947.0], [30.1, 947.0], [30.2, 947.0], [30.3, 947.0], [30.4, 947.0], [30.5, 947.0], [30.6, 947.0], [30.7, 947.0], [30.8, 947.0], [30.9, 947.0], [31.0, 947.0], [31.1, 947.0], [31.2, 947.0], [31.3, 947.0], [31.4, 947.0], [31.5, 947.0], [31.6, 947.0], [31.7, 947.0], [31.8, 947.0], [31.9, 947.0], [32.0, 947.0], [32.1, 947.0], [32.2, 947.0], [32.3, 947.0], [32.4, 947.0], [32.5, 947.0], [32.6, 947.0], [32.7, 947.0], [32.8, 947.0], [32.9, 947.0], [33.0, 947.0], [33.1, 947.0], [33.2, 947.0], [33.3, 947.0], [33.4, 947.0], [33.5, 947.0], [33.6, 948.0], [33.7, 948.0], [33.8, 948.0], [33.9, 948.0], [34.0, 948.0], [34.1, 948.0], [34.2, 948.0], [34.3, 948.0], [34.4, 948.0], [34.5, 948.0], [34.6, 948.0], [34.7, 948.0], [34.8, 948.0], [34.9, 948.0], [35.0, 948.0], [35.1, 948.0], [35.2, 948.0], [35.3, 948.0], [35.4, 948.0], [35.5, 948.0], [35.6, 948.0], [35.7, 948.0], [35.8, 948.0], [35.9, 949.0], [36.0, 949.0], [36.1, 949.0], [36.2, 949.0], [36.3, 949.0], [36.4, 949.0], [36.5, 949.0], [36.6, 949.0], [36.7, 949.0], [36.8, 949.0], [36.9, 949.0], [37.0, 949.0], [37.1, 949.0], [37.2, 949.0], [37.3, 949.0], [37.4, 949.0], [37.5, 949.0], [37.6, 949.0], [37.7, 949.0], [37.8, 949.0], [37.9, 949.0], [38.0, 949.0], [38.1, 949.0], [38.2, 949.0], [38.3, 949.0], [38.4, 949.0], [38.5, 949.0], [38.6, 949.0], [38.7, 949.0], [38.8, 949.0], [38.9, 949.0], [39.0, 949.0], [39.1, 949.0], [39.2, 950.0], [39.3, 950.0], [39.4, 950.0], [39.5, 950.0], [39.6, 950.0], [39.7, 950.0], [39.8, 950.0], [39.9, 950.0], [40.0, 950.0], [40.1, 950.0], [40.2, 950.0], [40.3, 950.0], [40.4, 950.0], [40.5, 950.0], [40.6, 950.0], [40.7, 950.0], [40.8, 950.0], [40.9, 950.0], [41.0, 950.0], [41.1, 950.0], [41.2, 950.0], [41.3, 950.0], [41.4, 950.0], [41.5, 951.0], [41.6, 951.0], [41.7, 951.0], [41.8, 951.0], [41.9, 951.0], [42.0, 951.0], [42.1, 951.0], [42.2, 951.0], [42.3, 951.0], [42.4, 951.0], [42.5, 951.0], [42.6, 951.0], [42.7, 951.0], [42.8, 951.0], [42.9, 951.0], [43.0, 951.0], [43.1, 951.0], [43.2, 951.0], [43.3, 951.0], [43.4, 951.0], [43.5, 951.0], [43.6, 951.0], [43.7, 951.0], [43.8, 951.0], [43.9, 951.0], [44.0, 951.0], [44.1, 951.0], [44.2, 951.0], [44.3, 951.0], [44.4, 951.0], [44.5, 951.0], [44.6, 951.0], [44.7, 951.0], [44.8, 952.0], [44.9, 952.0], [45.0, 952.0], [45.1, 952.0], [45.2, 952.0], [45.3, 952.0], [45.4, 952.0], [45.5, 952.0], [45.6, 952.0], [45.7, 952.0], [45.8, 952.0], [45.9, 952.0], [46.0, 952.0], [46.1, 952.0], [46.2, 952.0], [46.3, 952.0], [46.4, 952.0], [46.5, 952.0], [46.6, 952.0], [46.7, 952.0], [46.8, 952.0], [46.9, 952.0], [47.0, 952.0], [47.1, 952.0], [47.2, 952.0], [47.3, 953.0], [47.4, 953.0], [47.5, 953.0], [47.6, 953.0], [47.7, 953.0], [47.8, 953.0], [47.9, 953.0], [48.0, 953.0], [48.1, 953.0], [48.2, 953.0], [48.3, 953.0], [48.4, 953.0], [48.5, 953.0], [48.6, 953.0], [48.7, 953.0], [48.8, 953.0], [48.9, 953.0], [49.0, 953.0], [49.1, 953.0], [49.2, 953.0], [49.3, 953.0], [49.4, 953.0], [49.5, 953.0], [49.6, 953.0], [49.7, 953.0], [49.8, 953.0], [49.9, 953.0], [50.0, 953.0], [50.1, 954.0], [50.2, 954.0], [50.3, 954.0], [50.4, 954.0], [50.5, 954.0], [50.6, 954.0], [50.7, 954.0], [50.8, 954.0], [50.9, 954.0], [51.0, 954.0], [51.1, 955.0], [51.2, 955.0], [51.3, 955.0], [51.4, 955.0], [51.5, 955.0], [51.6, 955.0], [51.7, 955.0], [51.8, 955.0], [51.9, 955.0], [52.0, 955.0], [52.1, 955.0], [52.2, 955.0], [52.3, 955.0], [52.4, 955.0], [52.5, 955.0], [52.6, 955.0], [52.7, 955.0], [52.8, 955.0], [52.9, 955.0], [53.0, 956.0], [53.1, 956.0], [53.2, 956.0], [53.3, 956.0], [53.4, 956.0], [53.5, 956.0], [53.6, 956.0], [53.7, 956.0], [53.8, 956.0], [53.9, 956.0], [54.0, 957.0], [54.1, 957.0], [54.2, 957.0], [54.3, 957.0], [54.4, 957.0], [54.5, 957.0], [54.6, 957.0], [54.7, 957.0], [54.8, 957.0], [54.9, 957.0], [55.0, 957.0], [55.1, 957.0], [55.2, 957.0], [55.3, 957.0], [55.4, 957.0], [55.5, 957.0], [55.6, 957.0], [55.7, 957.0], [55.8, 957.0], [55.9, 957.0], [56.0, 957.0], [56.1, 957.0], [56.2, 957.0], [56.3, 957.0], [56.4, 957.0], [56.5, 957.0], [56.6, 957.0], [56.7, 957.0], [56.8, 957.0], [56.9, 958.0], [57.0, 958.0], [57.1, 958.0], [57.2, 958.0], [57.3, 958.0], [57.4, 958.0], [57.5, 958.0], [57.6, 958.0], [57.7, 958.0], [57.8, 958.0], [57.9, 958.0], [58.0, 958.0], [58.1, 958.0], [58.2, 958.0], [58.3, 958.0], [58.4, 958.0], [58.5, 958.0], [58.6, 958.0], [58.7, 958.0], [58.8, 958.0], [58.9, 958.0], [59.0, 959.0], [59.1, 959.0], [59.2, 959.0], [59.3, 959.0], [59.4, 959.0], [59.5, 959.0], [59.6, 959.0], [59.7, 959.0], [59.8, 959.0], [59.9, 959.0], [60.0, 959.0], [60.1, 959.0], [60.2, 959.0], [60.3, 959.0], [60.4, 959.0], [60.5, 959.0], [60.6, 959.0], [60.7, 959.0], [60.8, 959.0], [60.9, 959.0], [61.0, 959.0], [61.1, 959.0], [61.2, 959.0], [61.3, 959.0], [61.4, 959.0], [61.5, 960.0], [61.6, 960.0], [61.7, 960.0], [61.8, 960.0], [61.9, 960.0], [62.0, 960.0], [62.1, 960.0], [62.2, 960.0], [62.3, 960.0], [62.4, 960.0], [62.5, 960.0], [62.6, 960.0], [62.7, 960.0], [62.8, 960.0], [62.9, 960.0], [63.0, 961.0], [63.1, 961.0], [63.2, 961.0], [63.3, 961.0], [63.4, 961.0], [63.5, 961.0], [63.6, 961.0], [63.7, 961.0], [63.8, 961.0], [63.9, 961.0], [64.0, 961.0], [64.1, 961.0], [64.2, 961.0], [64.3, 961.0], [64.4, 961.0], [64.5, 961.0], [64.6, 961.0], [64.7, 961.0], [64.8, 961.0], [64.9, 961.0], [65.0, 961.0], [65.1, 961.0], [65.2, 961.0], [65.3, 962.0], [65.4, 962.0], [65.5, 962.0], [65.6, 962.0], [65.7, 962.0], [65.8, 962.0], [65.9, 962.0], [66.0, 962.0], [66.1, 962.0], [66.2, 962.0], [66.3, 962.0], [66.4, 962.0], [66.5, 962.0], [66.6, 962.0], [66.7, 962.0], [66.8, 962.0], [66.9, 962.0], [67.0, 962.0], [67.1, 962.0], [67.2, 962.0], [67.3, 962.0], [67.4, 962.0], [67.5, 962.0], [67.6, 962.0], [67.7, 962.0], [67.8, 962.0], [67.9, 962.0], [68.0, 963.0], [68.1, 963.0], [68.2, 963.0], [68.3, 963.0], [68.4, 963.0], [68.5, 963.0], [68.6, 963.0], [68.7, 963.0], [68.8, 963.0], [68.9, 963.0], [69.0, 963.0], [69.1, 963.0], [69.2, 963.0], [69.3, 963.0], [69.4, 963.0], [69.5, 963.0], [69.6, 963.0], [69.7, 963.0], [69.8, 963.0], [69.9, 963.0], [70.0, 963.0], [70.1, 964.0], [70.2, 964.0], [70.3, 964.0], [70.4, 964.0], [70.5, 964.0], [70.6, 964.0], [70.7, 964.0], [70.8, 964.0], [70.9, 964.0], [71.0, 964.0], [71.1, 964.0], [71.2, 964.0], [71.3, 964.0], [71.4, 964.0], [71.5, 964.0], [71.6, 964.0], [71.7, 964.0], [71.8, 964.0], [71.9, 964.0], [72.0, 964.0], [72.1, 964.0], [72.2, 964.0], [72.3, 964.0], [72.4, 964.0], [72.5, 964.0], [72.6, 964.0], [72.7, 964.0], [72.8, 964.0], [72.9, 964.0], [73.0, 965.0], [73.1, 965.0], [73.2, 965.0], [73.3, 965.0], [73.4, 965.0], [73.5, 965.0], [73.6, 965.0], [73.7, 965.0], [73.8, 965.0], [73.9, 965.0], [74.0, 965.0], [74.1, 965.0], [74.2, 965.0], [74.3, 965.0], [74.4, 965.0], [74.5, 965.0], [74.6, 965.0], [74.7, 965.0], [74.8, 965.0], [74.9, 965.0], [75.0, 965.0], [75.1, 965.0], [75.2, 965.0], [75.3, 965.0], [75.4, 965.0], [75.5, 965.0], [75.6, 965.0], [75.7, 966.0], [75.8, 966.0], [75.9, 966.0], [76.0, 966.0], [76.1, 966.0], [76.2, 966.0], [76.3, 966.0], [76.4, 966.0], [76.5, 966.0], [76.6, 966.0], [76.7, 966.0], [76.8, 966.0], [76.9, 966.0], [77.0, 966.0], [77.1, 966.0], [77.2, 966.0], [77.3, 966.0], [77.4, 966.0], [77.5, 966.0], [77.6, 966.0], [77.7, 966.0], [77.8, 966.0], [77.9, 966.0], [78.0, 966.0], [78.1, 966.0], [78.2, 966.0], [78.3, 966.0], [78.4, 967.0], [78.5, 967.0], [78.6, 967.0], [78.7, 967.0], [78.8, 967.0], [78.9, 967.0], [79.0, 967.0], [79.1, 967.0], [79.2, 967.0], [79.3, 968.0], [79.4, 968.0], [79.5, 968.0], [79.6, 968.0], [79.7, 968.0], [79.8, 968.0], [79.9, 968.0], [80.0, 968.0], [80.1, 968.0], [80.2, 968.0], [80.3, 969.0], [80.4, 969.0], [80.5, 969.0], [80.6, 969.0], [80.7, 970.0], [80.8, 970.0], [80.9, 970.0], [81.0, 971.0], [81.1, 971.0], [81.2, 971.0], [81.3, 971.0], [81.4, 971.0], [81.5, 971.0], [81.6, 972.0], [81.7, 972.0], [81.8, 972.0], [81.9, 972.0], [82.0, 972.0], [82.1, 972.0], [82.2, 972.0], [82.3, 972.0], [82.4, 972.0], [82.5, 972.0], [82.6, 972.0], [82.7, 972.0], [82.8, 973.0], [82.9, 973.0], [83.0, 974.0], [83.1, 974.0], [83.2, 974.0], [83.3, 974.0], [83.4, 974.0], [83.5, 974.0], [83.6, 974.0], [83.7, 975.0], [83.8, 975.0], [83.9, 975.0], [84.0, 975.0], [84.1, 978.0], [84.2, 978.0], [84.3, 979.0], [84.4, 979.0], [84.5, 982.0], [84.6, 982.0], [84.7, 982.0], [84.8, 982.0], [84.9, 982.0], [85.0, 982.0], [85.1, 983.0], [85.2, 983.0], [85.3, 983.0], [85.4, 983.0], [85.5, 984.0], [85.6, 984.0], [85.7, 984.0], [85.8, 984.0], [85.9, 984.0], [86.0, 986.0], [86.1, 986.0], [86.2, 986.0], [86.3, 986.0], [86.4, 987.0], [86.5, 987.0], [86.6, 990.0], [86.7, 990.0], [86.8, 990.0], [86.9, 990.0], [87.0, 991.0], [87.1, 991.0], [87.2, 991.0], [87.3, 991.0], [87.4, 992.0], [87.5, 992.0], [87.6, 992.0], [87.7, 992.0], [87.8, 996.0], [87.9, 996.0], [88.0, 996.0], [88.1, 996.0], [88.2, 996.0], [88.3, 997.0], [88.4, 997.0], [88.5, 997.0], [88.6, 997.0], [88.7, 998.0], [88.8, 998.0], [88.9, 1000.0], [89.0, 1000.0], [89.1, 1000.0], [89.2, 1000.0], [89.3, 1000.0], [89.4, 1000.0], [89.5, 1000.0], [89.6, 1000.0], [89.7, 1000.0], [89.8, 1000.0], [89.9, 1002.0], [90.0, 1002.0], [90.1, 1003.0], [90.2, 1003.0], [90.3, 1004.0], [90.4, 1004.0], [90.5, 1004.0], [90.6, 1004.0], [90.7, 1004.0], [90.8, 1006.0], [90.9, 1006.0], [91.0, 1008.0], [91.1, 1008.0], [91.2, 1009.0], [91.3, 1009.0], [91.4, 1011.0], [91.5, 1011.0], [91.6, 1011.0], [91.7, 1011.0], [91.8, 1013.0], [91.9, 1013.0], [92.0, 1014.0], [92.1, 1014.0], [92.2, 1014.0], [92.3, 1014.0], [92.4, 1015.0], [92.5, 1015.0], [92.6, 1016.0], [92.7, 1016.0], [92.8, 1016.0], [92.9, 1017.0], [93.0, 1017.0], [93.1, 1018.0], [93.2, 1018.0], [93.3, 1018.0], [93.4, 1018.0], [93.5, 1019.0], [93.6, 1019.0], [93.7, 1020.0], [93.8, 1020.0], [93.9, 1023.0], [94.0, 1023.0], [94.1, 1027.0], [94.2, 1027.0], [94.3, 1031.0], [94.4, 1031.0], [94.5, 1031.0], [94.6, 1031.0], [94.7, 1033.0], [94.8, 1033.0], [94.9, 1036.0], [95.0, 1036.0], [95.1, 1037.0], [95.2, 1037.0], [95.3, 1037.0], [95.4, 1038.0], [95.5, 1038.0], [95.6, 1039.0], [95.7, 1039.0], [95.8, 1043.0], [95.9, 1043.0], [96.0, 1043.0], [96.1, 1043.0], [96.2, 1045.0], [96.3, 1045.0], [96.4, 1062.0], [96.5, 1062.0], [96.6, 1080.0], [96.7, 1080.0], [96.8, 1087.0], [96.9, 1087.0], [97.0, 1094.0], [97.1, 1094.0], [97.2, 1098.0], [97.3, 1098.0], [97.4, 1114.0], [97.5, 1114.0], [97.6, 1125.0], [97.7, 1126.0], [97.8, 1126.0], [97.9, 1132.0], [98.0, 1132.0], [98.1, 1141.0], [98.2, 1141.0], [98.3, 1159.0], [98.4, 1159.0], [98.5, 1169.0], [98.6, 1169.0], [98.7, 1170.0], [98.8, 1170.0], [98.9, 1178.0], [99.0, 1178.0], [99.1, 1183.0], [99.2, 1183.0], [99.3, 1216.0], [99.4, 1216.0], [99.5, 1224.0], [99.6, 1224.0], [99.7, 1224.0], [99.8, 1224.0], [99.9, 1297.0]], "isOverall": false, "label": "GET / config=2", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 4.0, "minX": 900.0, "maxY": 463.0, "series": [{"data": [[1100.0, 10.0], [1200.0, 4.0], [900.0, 463.0], [1000.0, 44.0]], "isOverall": false, "label": "GET / config=2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 521.0, "minX": 1.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 521.0, "series": [{"data": [], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 521.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 3.866666666666667, "minX": 1.77878154E12, "maxY": 12.66122448979592, "series": [{"data": [[1.7787816E12, 12.54022988505747], [1.77878166E12, 12.66122448979592], [1.77878154E12, 3.866666666666667]], "isOverall": false, "label": "HTTP workload", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878166E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 946.5, "minX": 1.0, "maxY": 990.25, "series": [{"data": [[2.0, 989.0], [8.0, 987.5], [9.0, 990.25], [10.0, 962.6666666666666], [11.0, 982.3333333333334], [3.0, 946.5], [12.0, 978.4444444444445], [13.0, 966.0717391304355], [4.0, 946.6], [1.0, 965.0], [5.0, 949.5], [6.0, 948.4], [7.0, 950.8]], "isOverall": false, "label": "GET / config=2", "isController": false}, {"data": [[12.347408829174663, 965.9193857965448]], "isOverall": false, "label": "GET / config=2-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 13.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 39.75, "minX": 1.77878154E12, "maxY": 1004.85, "series": [{"data": [[1.7787816E12, 1004.85], [1.77878166E12, 943.25], [1.77878154E12, 57.75]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7787816E12, 691.65], [1.77878166E12, 649.25], [1.77878154E12, 39.75]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878166E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 950.8, "minX": 1.77878154E12, "maxY": 975.5061224489792, "series": [{"data": [[1.7787816E12, 957.7892720306512], [1.77878166E12, 975.5061224489792], [1.77878154E12, 950.8]], "isOverall": false, "label": "GET / config=2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878166E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 950.2666666666667, "minX": 1.77878154E12, "maxY": 975.4571428571433, "series": [{"data": [[1.7787816E12, 957.7049808429122], [1.77878166E12, 975.4571428571433], [1.77878154E12, 950.2666666666667]], "isOverall": false, "label": "GET / config=2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878166E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.06938775510204079, "minX": 1.77878154E12, "maxY": 1.2666666666666668, "series": [{"data": [[1.7787816E12, 0.08812260536398472], [1.77878166E12, 0.06938775510204079], [1.77878154E12, 1.2666666666666668]], "isOverall": false, "label": "GET / config=2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878166E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 921.0, "minX": 1.77878154E12, "maxY": 1297.0, "series": [{"data": [[1.7787816E12, 1141.0], [1.77878166E12, 1297.0], [1.77878154E12, 1020.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7787816E12, 929.0], [1.77878166E12, 939.0], [1.77878154E12, 921.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7787816E12, 973.8], [1.77878166E12, 1028.6], [1.77878154E12, 1019.4]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7787816E12, 1059.7199999999998], [1.77878166E12, 1224.0], [1.77878154E12, 1020.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7787816E12, 952.0], [1.77878166E12, 958.0], [1.77878154E12, 941.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7787816E12, 1000.0], [1.77878166E12, 1121.6999999999998], [1.77878154E12, 1020.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878166E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 936.0, "minX": 2.0, "maxY": 1000.0, "series": [{"data": [[4.0, 955.0], [2.0, 952.5], [8.0, 953.5], [5.0, 936.0], [3.0, 956.0], [6.0, 1000.0], [7.0, 953.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 936.0, "minX": 2.0, "maxY": 1000.0, "series": [{"data": [[4.0, 955.0], [2.0, 952.5], [8.0, 953.5], [5.0, 936.0], [3.0, 956.0], [6.0, 1000.0], [7.0, 953.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.26666666666666666, "minX": 1.77878154E12, "maxY": 4.45, "series": [{"data": [[1.7787816E12, 4.45], [1.77878166E12, 3.966666666666667], [1.77878154E12, 0.26666666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878166E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.25, "minX": 1.77878154E12, "maxY": 4.35, "series": [{"data": [[1.7787816E12, 4.35], [1.77878166E12, 4.083333333333333], [1.77878154E12, 0.25]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77878166E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.25, "minX": 1.77878154E12, "maxY": 4.35, "series": [{"data": [[1.7787816E12, 4.35], [1.77878166E12, 4.083333333333333], [1.77878154E12, 0.25]], "isOverall": false, "label": "GET / config=2-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878166E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.25, "minX": 1.77878154E12, "maxY": 4.35, "series": [{"data": [[1.7787816E12, 4.35], [1.77878166E12, 4.083333333333333], [1.77878154E12, 0.25]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77878166E12, "title": "Total Transactions Per Second"}},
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

