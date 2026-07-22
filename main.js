console.log("MarioKart World α0.3");


// ===============================
// チーム情報
// ===============================

let teams = [];



// ===============================
// 得点表
// ===============================


const SCORE_TABLE_12 = [

15,12,10,9,8,7,6,5,4,3,2,1

];


const SCORE_TABLE_24 = [

15,12,10,9,9,8,8,7,7,6,6,6,
5,5,5,4,4,4,3,3,3,2,2,1

];



function getPoint(rank){

    if(playerCount === 24){

        return SCORE_TABLE_24[rank-1] ?? 0;

    }

    return SCORE_TABLE_12[rank-1] ?? 0;

}



let playerCount;
let raceCount;
let teamSize;

// ===============================
// HTML設定取得
// ===============================

function loadSetting(){

    playerCount =
    Number(
        document.querySelector(
            'input[name="playerCount"]:checked'
        ).value
    );


    raceCount =
    Number(
        document.getElementById("raceCount").value
    );


    teamSize =
    Number(
        document.getElementById("teamSize").value
    );

}



// ===============================
// データ保存
// ===============================


let raceData=[];



function initializeRaceData(){

    raceData=[];


    for(let r=1;r<=raceCount;r++){

        raceData[r]=[];

    }

}



// ===============================
// チーム生成
// ===============================


function createTeams(){

    teams=[];


    const count =
    Math.floor(playerCount/teamSize);



    for(let i=0;i<count;i++){


        const key =
        String.fromCharCode(65+i);



        teams.push({

            name:"",

            key:"",

            offset:0

        });


    }

}



// ===============================
// チーム設定表示
// ===============================


const teamTableBody =
document.querySelector("#teamSettingTable tbody");



function renderTeamSetting(){


    if(!teamTableBody)return;


    teamTableBody.innerHTML="";


    teams.forEach((team,index)=>{


        const tr=document.createElement("tr");


        tr.innerHTML=`

        <td>${index+1}</td>

        <td>
        <input class="teamName" value="${team.name}">
        </td>

        <td>
        <input class="teamKey" value="${team.key}">
        </td>

        <td>
        <input class="teamOffset"
        type="text"
        inputmode="numeric"
        value="${team.offset}">
        </td>

        `;


        teamTableBody.appendChild(tr);


    });


}


// ===============================
// 順位入力表作成
// ===============================


function createRankTable(){

    const container =
    document.getElementById("rankTableContainer");


    container.innerHTML="";


    const table =
    document.createElement("table");


    table.id="rankTable";



    const thead =
    document.createElement("thead");


    const headRow =
    document.createElement("tr");



    const rankHead =
    document.createElement("th");


    rankHead.textContent="順位";


    headRow.appendChild(rankHead);



    for(let race=1; race<=raceCount; race++){


        const th =
        document.createElement("th");


        th.textContent="R"+race;


        headRow.appendChild(th);


    }


    thead.appendChild(headRow);

    table.appendChild(thead);



    const tbody =
    document.createElement("tbody");



    for(let rank=1; rank<=playerCount; rank++){


        const tr =
        document.createElement("tr");



        const rankCell =
        document.createElement("td");


        rankCell.className="rankNumber";

        rankCell.textContent=rank;


        tr.appendChild(rankCell);



        for(let race=1; race<=raceCount; race++){


            const td =
            document.createElement("td");


            td.className="rankCell";



            const input =
            document.createElement("input");


            input.className="rankInputBox";


            input.dataset.rank=rank;


            input.dataset.race=race;


            input.type="text";


            input.maxLength=1;


            input.autocomplete="off";


            input.spellcheck=false;



            td.appendChild(input);


            tr.appendChild(td);


        }


        tbody.appendChild(tr);


    }


    table.appendChild(tbody);


    container.appendChild(table);

    // 保存済み順位を復元
    for(let r=1; r<=raceCount; r++){

        for(let rank=1; rank<=playerCount; rank++){

            const key = raceData[r]?.[rank];

            if(key){

                const input =
                document.querySelector(
                `.rankInputBox[data-rank="${rank}"][data-race="${r}"]`
                );

                if(input){

                    input.value = key;

                }

            }

        }

    }


}




// ===============================
// チームキー取得
// ===============================


function getTeamByKey(key){

    if(!key) return null;


    const upper =
    key.toUpperCase();


    return teams.find(
        team =>
        team.key &&
        team.key === upper
    );

}





// ===============================
// 順位更新
// ===============================


function updateRanking(){


    let score={};


    teams.forEach(team=>{

    if(team.key){

        score[team.key] =
        Number(team.offset) || 0;

    }

});



    for(let r=1;r<=raceCount;r++){

        for(let rank=1;rank<=playerCount;rank++){


            const key =
            raceData[r][rank];


            if(key){

                score[key]+=getPoint(rank);

            }


        }

    }



    let ranking =
    teams.map(team=>({


        name:team.name,

        key:team.key,

        score:score[team.key]


    }));



    ranking.sort((a,b)=>{

        return b.score-a.score;

    });



    let result="";

    let copy="";

    let currentRank=1;



    ranking.forEach((team,index)=>{


        if(
            index>0 &&
            team.score===ranking[index-1].score
        ){

            // 同順位維持

        }
        else{

            currentRank=index+1;

        }



        let medal="";


        if(currentRank===1)
            medal="";


        else if(currentRank===2)
            medal="";


        else if(currentRank===3)
            medal="";



        result +=

        `${medal}${currentRank}位 ${team.name} ${team.score}点\n`;



        // コピー用
        copy +=

        `${team.name} ${team.score} /`;



    });



    // 残りレース数計算

    let finishedRace=0;


    for(let r=1;r<=raceCount;r++){


        let count=0;


        for(let rank=1;rank<=playerCount;rank++){


            if(raceData[r][rank]){

                count++;

            }

        }


        if(count===playerCount){

            finishedRace++;

        }


    }



    copy += `@${raceCount-finishedRace}`;



    document.getElementById("rankingTable")
    .textContent=result;



    document.getElementById("resultText")
    .value=copy;


}






// ===============================
// 順位入力イベント
// ===============================


function setupInputEvents(){


    const inputs =
    document.querySelectorAll(".rankInputBox");



    inputs.forEach(input=>{


        input.addEventListener("input",()=>{


            if(input.value==="")
                return;



            const team =
            getTeamByKey(input.value);



            if(!team){


                input.value="";

                return;

            }



            input.value=team.key;



            const rank =
            Number(input.dataset.rank);


            const race =
            Number(input.dataset.race);



            // 同じチームの人数チェック

let count = 0;


for(let i=1;i<=playerCount;i++){

    if(raceData[race][i] === team.key){

        count++;

    }

}


// 現在入力しようとしている分を加算
if(count >= teamSize){

    input.value="";

    return;

}



raceData[race][rank]=team.key;

saveData();

updateRanking();


            const next =
            document.querySelector(

            `[data-rank="${rank+1}"][data-race="${race}"]`

            );



            if(next){

                next.focus();

            }



        });





        input.addEventListener("keydown",e=>{


            const rank =
            Number(input.dataset.rank);


            const race =
            Number(input.dataset.race);



            let next=null;



            if(e.key==="Enter" ||
               e.key==="ArrowDown"){


                e.preventDefault();


                next=document.querySelector(

                `[data-rank="${rank+1}"][data-race="${race}"]`

                );


            }



            else if(e.key==="ArrowUp"){


                e.preventDefault();


                next=document.querySelector(

                `[data-rank="${rank-1}"][data-race="${race}"]`

                );


            }



            else if(e.key==="ArrowRight"){


                e.preventDefault();


                next=document.querySelector(

                `[data-rank="${rank}"][data-race="${race+1}"]`

                );


            }

            else if(e.key==="Backspace"){


                e.preventDefault();


                const rank =
                Number(input.dataset.rank);


                const race =
                Number(input.dataset.race);



                // 今のセルに文字がある場合
                if(input.value !== ""){


                    input.value="";


                    raceData[race][rank]=null;


                    updateRanking();


                }


                // 今のセルが空の場合
                else{


                    const prev =
                    document.querySelector(

                    `[data-rank="${rank-1}"][data-race="${race}"]`

                    );



                    if(prev){


                        const prevRank =
                        Number(prev.dataset.rank);



                        prev.value="";


                        raceData[race][prevRank]=null;


                        updateRanking();


                        prev.focus();


                    }


                }


            }



            else if(e.key==="ArrowLeft"){


                e.preventDefault();


                next=document.querySelector(

                `[data-rank="${rank}"][data-race="${race-1}"]`

                );


            }



            if(next){

                next.focus();

            }



        });



    });


}


// ===============================
// チーム設定イベント
// ===============================


function setupTeamInputEvents(){


    const nameInputs =
    document.querySelectorAll(".teamName");


    const keyInputs =
    document.querySelectorAll(".teamKey");

    const offsetInputs =
    document.querySelectorAll(".teamOffset");



    nameInputs.forEach((input,index)=>{


        input.addEventListener("input",()=>{


            teams[index].name =
            input.value;

            saveData();

            updateRanking();


        });


    });

    offsetInputs.forEach((input,index)=>{

    input.addEventListener("input",()=>{

        teams[index].offset =
        Number(input.value) || 0;

        saveData();

        updateRanking();

    });

});




   keyInputs.forEach((input,index)=>{


        input.addEventListener("input",()=>{


            teams[index].key =
            input.value.toUpperCase();


            input.value =
            teams[index].key;


            saveData();

            updateRanking();


        });


    });

    // ===============================
// チーム設定移動操作
// ===============================

const teamInputs =
document.querySelectorAll(
"#teamSettingTable tbody input"
);


teamInputs.forEach((input)=>{


    input.addEventListener("keydown",e=>{


        const td =
        input.parentElement;


        const tr =
        td.parentElement;


        const row =
        tr.sectionRowIndex + 1;


        const col =
        td.cellIndex;



        let next=null;



        // Enter → 下へ
        if(e.key==="Enter"){


            e.preventDefault();


            next =
            document.querySelector(
            `#teamSettingTable tbody tr:nth-child(${row+1}) td:nth-child(${col+1}) input`
            );


        }



        // 上
        else if(e.key==="ArrowUp"){


            e.preventDefault();


            next =
            document.querySelector(
            `#teamSettingTable tbody tr:nth-child(${row-1}) td:nth-child(${col+1}) input`
            );


        }



        // 下
        else if(e.key==="ArrowDown"){


            e.preventDefault();


            next =
            document.querySelector(
            `#teamSettingTable tbody tr:nth-child(${row+1}) td:nth-child(${col+1}) input`
            );


        }



        // 左
        else if(e.key==="ArrowLeft"){


            e.preventDefault();


            const index =
            [...teamInputs].indexOf(input);


            if(index>0){

                next =
                teamInputs[index-1];

            }


        }



        // 右
        else if(e.key==="ArrowRight"){


            e.preventDefault();


            const index =
            [...teamInputs].indexOf(input);


            if(index < teamInputs.length-1){

                next =
                teamInputs[index+1];

            }


        }



        if(next){

            next.focus();


            // カーソルを文字の最後へ移動
            const length = next.value.length;

            next.setSelectionRange(length, length);

        }


    });


});


}


// ===============================
// データ保存
// ===============================

function saveData(){

    localStorage.setItem(
        "marioKartTeams",
        JSON.stringify(teams)
    );


    localStorage.setItem(
        "marioKartRaceData",
        JSON.stringify(raceData)
    );


    localStorage.setItem(
        "marioKartSetting",
        JSON.stringify({

            playerCount,
            raceCount,
            teamSize

        })
    );

}


function loadData(){

    const savedSetting =
    localStorage.getItem("marioKartSetting");


    const savedTeams =
    localStorage.getItem("marioKartTeams");


    const savedRace =
    localStorage.getItem("marioKartRaceData");



    // 設定読み込み

    if(savedSetting){

        const setting =
        JSON.parse(savedSetting);


        playerCount = setting.playerCount;
        raceCount = setting.raceCount;
        teamSize = setting.teamSize;


        document.querySelector(
        `input[name="playerCount"][value="${playerCount}"]`
        ).checked=true;


        document.getElementById("raceCount")
        .value=raceCount;


        document.getElementById("teamSize")
        .value=teamSize;

    }

    else{

        loadSetting();

    }




    // チーム読み込み

    if(savedTeams){

        teams =
        JSON.parse(savedTeams);


        teams.forEach((team)=>{

            if(team.name===undefined){

                team.name="";

            }

            if(team.key===undefined){

                team.key="";

            }

            if(team.offset===undefined){

                team.offset=0;

            }

        });


    }




    // レース結果読み込み

    if(savedRace){

        raceData =
        JSON.parse(savedRace);

    }


}




// ===============================
// コピー
// ===============================


const copyButton =
document.getElementById("copyButton");



copyButton.addEventListener("click",()=>{


    const text =
    document.getElementById("resultText").value;



    navigator.clipboard.writeText(text)
    .then(()=>{


        copyButton.textContent="✅";


        setTimeout(()=>{


            copyButton.textContent="📋";


        },1000);



    });


});







// ===============================
// 設定変更
// ===============================



const playerRadios =
document.querySelectorAll(
'input[name="playerCount"]'
);



playerRadios.forEach(radio=>{

    radio.addEventListener("change",()=>{

        updateSetting();

    });

});




document.getElementById("teamSize")
.addEventListener("change",()=>{


    updateSetting();


});






document.getElementById("raceCount")
.addEventListener("change",()=>{


    updateSetting();


});








// ===============================
// 設定反映
// ===============================


function updateSetting(){

    loadSetting();


    const oldTeams =
    [...teams];


    createTeams();



    teams.forEach((team,index)=>{


        if(oldTeams[index]){


        team.name =
        oldTeams[index].name;


        team.key =
        oldTeams[index].key;


        team.offset =
        oldTeams[index].offset;


    }


    });



    renderTeamSetting();


    initializeRaceData();

    createRankTable();

    setupTeamInputEvents();

    setupInputEvents();

    updateRanking();

    saveData();

}



// ===============================
// 初期起動
// ===============================


function initialize(){


    loadData();


    if(teams.length===0){

        createTeams();

    }


    if(raceData.length===0){

        initializeRaceData();

    }


    renderTeamSetting();


    createRankTable();


    setupTeamInputEvents();


    setupInputEvents();


    updateRanking();


}

initialize();