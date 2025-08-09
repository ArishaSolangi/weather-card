var weather = ["Summer", "Winter", "Autumn", "Spring", "Rainy", "Cloudy"];
var userInput = prompt(`Enter any weather?\n
Summer - Winter - Rainy - Autumn - Spring\n `)
var flag = false;
for (var i = 0; i < weather.length; i++) {
  if (userInput === "winter" || userInput === "Winter") {
    flag = true;
    //winter
    document.writeln(`
            <div class="background background1"></div>

    <div id="curve" class="card card1">
        <div class="footer">

            <svg id="curve">
                <path id="p" d="M0,200 Q80,100 400,200 V150 H0 V50" transform="translate(0 300)" />
                <rect id="dummyRect" x="0" y="0" height="450" width="400" fill="transparent" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,100 400,50 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseover" end="dummyRect.mouseout" dur="0.1s" id="bounce1" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,0 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce1.end" end="dummyRect.mouseout" dur="0.15s" id="bounce2" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,80 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce2.end" end="dummyRect.mouseout" dur="0.15s" id="bounce3" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,45 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce3.end" end="dummyRect.mouseout" dur="0.1s" id="bounce4" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,50 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce4.end" end="dummyRect.mouseout" dur="0.05s" id="bounce5" />

                <animate xlink:href="#p" attributeName="d" to="M0,200 Q80,100 400,200 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseout" dur="0.15s" id="bounceOut" />
            </svg>
            <div class="info">
                <h4 class="name"><b>Winter Season</b></h4>
                <p class="job"><b> "Let us love winter, for it is the spring of genius."</b></p>
            </div>
        </div>
        <div class="card-blur"></div>
    </div>
`);
    break;
  } if (userInput === "summer" || userInput === "Summer") {
    flag = true;
    document.writeln(`
      <div class="background background2"></div>
    <div id="curve" class="card card2">
        <div class="footer">

            <svg id="curve">
                <path id="p" d="M0,200 Q80,100 400,200 V150 H0 V50" transform="translate(0 300)" />
                <rect id="dummyRect" x="0" y="0" height="450" width="400" fill="transparent" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,100 400,50 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseover" end="dummyRect.mouseout" dur="0.1s" id="bounce1" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,0 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce1.end" end="dummyRect.mouseout" dur="0.15s" id="bounce2" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,80 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce2.end" end="dummyRect.mouseout" dur="0.15s" id="bounce3" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,45 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce3.end" end="dummyRect.mouseout" dur="0.1s" id="bounce4" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,50 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce4.end" end="dummyRect.mouseout" dur="0.05s" id="bounce5" />

                <animate xlink:href="#p" attributeName="d" to="M0,200 Q80,100 400,200 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseout" dur="0.15s" id="bounceOut" />
            </svg>
            <div class="info">
                <h4 class="name"><b>Summer Season</b></h4>
                <p class="job"><b> "Summer has filled her veins with light and her heart is washed with her own beauty"</b></p>
            </div>
        </div>
        <div class="card-blur"></div>
    </div>
    `);
    break;
  } if (userInput === "rainy" || userInput === "Rainy") {
    flag = true;
    document.writeln(`
      <div class="background background3"></div>
    <div id="curve" class="card card3">
        <div class="footer">

            <svg id="curve">
                <path id="p" d="M0,200 Q80,100 400,200 V150 H0 V50" transform="translate(0 300)" />
                <rect id="dummyRect" x="0" y="0" height="450" width="400" fill="transparent" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,100 400,50 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseover" end="dummyRect.mouseout" dur="0.1s" id="bounce1" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,0 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce1.end" end="dummyRect.mouseout" dur="0.15s" id="bounce2" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,80 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce2.end" end="dummyRect.mouseout" dur="0.15s" id="bounce3" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,45 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce3.end" end="dummyRect.mouseout" dur="0.1s" id="bounce4" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,50 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce4.end" end="dummyRect.mouseout" dur="0.05s" id="bounce5" />

                <animate xlink:href="#p" attributeName="d" to="M0,200 Q80,100 400,200 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseout" dur="0.15s" id="bounceOut" />
            </svg>
            <div class="info">
                <h4 class="name"><b>Rainy Season</b></h4>
                <p class="job"><b> "Let the rain wash away all the pain." </b></p>
            </div>
        </div>
        <div class="card-blur"></div>
    </div>
    `);
    break;
  
  } if (userInput === "spring" || userInput === "Spring") {
    flag = true;
    document.writeln(`
      <div class="background background5"></div>
    <div id="curve" class="card card5">
        <div class="footer">

            <svg id="curve">
                <path id="p" d="M0,200 Q80,100 400,200 V150 H0 V50" transform="translate(0 300)" />
                <rect id="dummyRect" x="0" y="0" height="450" width="400" fill="transparent" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,100 400,50 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseover" end="dummyRect.mouseout" dur="0.1s" id="bounce1" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,0 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce1.end" end="dummyRect.mouseout" dur="0.15s" id="bounce2" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,80 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce2.end" end="dummyRect.mouseout" dur="0.15s" id="bounce3" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,45 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce3.end" end="dummyRect.mouseout" dur="0.1s" id="bounce4" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,50 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce4.end" end="dummyRect.mouseout" dur="0.05s" id="bounce5" />

                <animate xlink:href="#p" attributeName="d" to="M0,200 Q80,100 400,200 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseout" dur="0.15s" id="bounceOut" />
            </svg>
            <div class="info">
                <h4 class="name"><b>Spring Season</b></h4>
                <p class="job"><b>"Spring unlocks the flowers to paint the laughing soil." </b></p>
            </div>
        </div>
        <div class="card-blur"></div>
    </div>
    `);
    break;
  } if (userInput === "Autumn" || userInput === "autumn") {
    flag = true;
    document.writeln(`
      <div class="background background6"></div>
    <div id="curve" class="card card6">
        <div class="footer">

            <svg id="curve">
                <path id="p" d="M0,200 Q80,100 400,200 V150 H0 V50" transform="translate(0 300)" />
                <rect id="dummyRect" x="0" y="0" height="450" width="400" fill="transparent" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,100 400,50 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseover" end="dummyRect.mouseout" dur="0.1s" id="bounce1" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,0 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce1.end" end="dummyRect.mouseout" dur="0.15s" id="bounce2" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,80 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce2.end" end="dummyRect.mouseout" dur="0.15s" id="bounce3" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,45 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce3.end" end="dummyRect.mouseout" dur="0.1s" id="bounce4" />
                <animate xlink:href="#p" attributeName="d" to="M0,50 Q80,50 400,50 V150 H0 V50" fill="freeze"
                    begin="bounce4.end" end="dummyRect.mouseout" dur="0.05s" id="bounce5" />

                <animate xlink:href="#p" attributeName="d" to="M0,200 Q80,100 400,200 V150 H0 V50" fill="freeze"
                    begin="dummyRect.mouseout" dur="0.15s" id="bounceOut" />
            </svg>
            <div class="info">
                <h4 class="name"><b>Autumn Season</b></h4>
                <p class="job"><b>"Autumn... the year's last, loveliest smile." </b></p>
            </div>
        </div>
        <div class="card-blur"></div>
    </div>
    `);
    break;
  }else{
    alert("Invalid weather...");
    break;
  }
}