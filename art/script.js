
const IMGS = [
	"https://i.imgur.com/jx7dcvj.png",
	"https://i.imgur.com/P4CdrVM.png",
	"https://i.imgur.com/wBZqGfn.png",
	"https://i.imgur.com/jtLvmrp.png",
	"https://i.imgur.com/IIJ4G6t.jpg",
	"https://i.imgur.com/t1YtOYv.png",
	"https://i.imgur.com/2O2zcOS.jpg",
	"https://i.imgur.com/npmpZn3.png",
	"https://i.imgur.com/kGs4M0G.png",
	"https://i.imgur.com/y9QErPd.png",
	"https://i.imgur.com/gbNm6Ri.png",
	"https://i.imgur.com/ZD9zmKZ.png",
	"https://i.imgur.com/8izMtyR.png",
	"https://i.imgur.com/Jj7JBi8.png",
	"https://i.imgur.com/KR9S7aL.png",
	"https://i.imgur.com/gXs27k4.png",
	"https://i.imgur.com/CJL9F88.png",
	"https://i.imgur.com/wlSsPfj.png",
	"https://i.imgur.com/xsW8RJo.png",
	"https://i.imgur.com/nGRHMY3.png",
	"https://i.imgur.com/xrryrAO.png",
	"https://i.imgur.com/r8eu8Kd.png",
	"https://i.imgur.com/UztR6I8.jpg",
	"https://i.imgur.com/8R2b5T2.png",
	"https://i.imgur.com/k2BXPal.png",
	"https://i.imgur.com/fEx4tsM.png",
	"https://i.imgur.com/OrRqNi9.jpg",
	"https://i.imgur.com/YWuvl84.png",
	"https://i.imgur.com/oTrG2gZ.png",
	"https://i.imgur.com/iSjXI1z.png",
	"https://i.imgur.com/Dccg7Iy.jpg",
	"https://i.imgur.com/huiRnF1.jpg",
	"https://i.imgur.com/b8TD9DD.png",
	"https://i.imgur.com/DbbwmOw.jpg",
	"https://i.imgur.com/z3Zw77w.png",
	"https://i.imgur.com/OF3EcBA.png",
	"https://i.imgur.com/4oQeab8.png",
	"https://i.imgur.com/6hV13L5.png",
	"https://i.imgur.com/cBqsxX7.jpg",
	"https://i.imgur.com/VDb9qKg.jpg",
	"https://i.imgur.com/dSZeovC.png",
	"https://i.imgur.com/ffjETd8.png",
	"https://i.imgur.com/v2yXJMe.png",
	"https://i.imgur.com/6XDhNUL.png",
	"https://i.imgur.com/J9O43aW.png",
	"https://i.imgur.com/sMtibCp.png",
	"https://i.imgur.com/ULKZ77Q.png",
	"https://i.imgur.com/z8pVPLR.png",
	"https://i.imgur.com/uktoDBj.png",
	"https://i.imgur.com/7WXWkAF.png",
	"https://i.imgur.com/o9Ae2g4.png",
	"https://i.imgur.com/BCKXcXF.png",
	"https://i.imgur.com/ttUUbRz.png",
	"https://i.imgur.com/Bmi3FzO.png",
	"https://i.imgur.com/6hdcrB1.png",
	"https://i.imgur.com/aZJPcvb.png",
	"https://i.imgur.com/OZXZqNn.png",
	"https://i.imgur.com/zigpqRG.png",
	"https://i.imgur.com/N2VwtMi.png",
	"https://i.imgur.com/3cuQ9SZ.png",
	"https://i.imgur.com/ZmNbdwK.png",
	"https://i.imgur.com/ahTBBlG.png",
	"https://i.imgur.com/B4mr0jh.png",
	"https://i.imgur.com/rsZVMtg.png",
	"https://i.imgur.com/583bbju.png",
	"https://i.imgur.com/EgRv298.png",
	"https://i.imgur.com/vHpQIVE.png",
	"https://i.imgur.com/8Zm6x7H.png",
	"https://i.imgur.com/e1J8xda.png",
	"https://i.imgur.com/GzOD9BJ.png",
	"https://i.imgur.com/dtK7xp9.png",
	"https://i.imgur.com/EdOFJ7e.png",
	"https://i.imgur.com/cEwfuG0.png",
	"https://i.imgur.com/S7qMA2r.png",
	"https://i.imgur.com/q2oViuM.png",
	"https://i.imgur.com/7riWvAU.png",
	"https://i.imgur.com/y5sUp4f.png",
	"https://i.imgur.com/yIbn3z4.png",
	"https://i.imgur.com/brqFK7J.png",
	"https://i.imgur.com/cBB4BG7.jpg",
	"https://i.imgur.com/jWGno24.jpg",
	"https://i.imgur.com/L60BiSO.png",
	"https://i.imgur.com/DsA7Kcy.png",
	"https://i.imgur.com/YY3MdLT.png",
	"https://i.imgur.com/hGIGrWd.png",
	"https://i.imgur.com/sB4VMnp.png",
	"https://i.imgur.com/U6Fq8XY.png",
	"https://i.imgur.com/ttY9h2j.png",
	"https://i.imgur.com/An7aCNn.png",
	"https://i.imgur.com/AvbQGte.png",
	"https://i.imgur.com/tuKOtQA.png",
	"https://i.imgur.com/UtFWUEf.png",
	"https://i.imgur.com/8zBhnEt.png",
	"https://i.imgur.com/iKMWmWw.png",
	"https://i.imgur.com/TTZ7CQj.png",
	"https://i.imgur.com/O71hZ4o.png",
	"https://i.imgur.com/jkzFwDj.png",
	"https://i.imgur.com/0bUmb52.png",
	"https://i.imgur.com/Ah8Jhi4.png",
	"https://i.imgur.com/LaFslbo.png",
	"https://i.imgur.com/k5sxgpE.png",
	"https://i.imgur.com/Ui292Tb.png",
	"https://i.imgur.com/Y251k2J.png",
	"https://i.imgur.com/9UaF494.png",
	"https://i.imgur.com/C7kbjGz.png",
	"https://i.imgur.com/OPRktgs.png",
	"https://i.imgur.com/aAxs2lF.png",
	"https://i.imgur.com/AqcEcr6.png",
	"https://i.imgur.com/gsum8wj.png",
	"https://i.imgur.com/Go7r27r.png",
	"https://i.imgur.com/j2iocSH.png",
	"https://i.imgur.com/31nn5Xi.png",
	"https://i.imgur.com/gSwa8FH.png",
	"https://i.imgur.com/1De6L8c.png",
	"https://i.imgur.com/loYYCEs.png",
	"https://i.imgur.com/LH2VpZL.png",
	"https://i.imgur.com/EiB8QgW.png",
	"https://i.imgur.com/0gLM2PZ.png",
	"https://i.imgur.com/dXEAzhc.png",
	"https://i.imgur.com/OQ5aGfR.png",
	"https://i.imgur.com/uIZhZxd.png",
	"https://i.imgur.com/gdCLrOr.png",
	"https://i.imgur.com/vL4BsvB.png",
	"https://i.imgur.com/PnNGs6j.png",
	"https://i.imgur.com/PxaCe00.png",
	"https://i.imgur.com/jQWZzEh.png",
	"https://i.imgur.com/iJ7Jrom.png",
	"https://i.imgur.com/AMyZeC6.png",
	"https://i.imgur.com/NZzBkzU.png",
	"https://i.imgur.com/pmrVU9T.png",
	"https://i.imgur.com/4AZGFeq.png",
	"https://i.imgur.com/cnMeK8Y.png",
	"https://i.imgur.com/McLgNE5.png",
	"https://i.imgur.com/MWtRcwZ.png",
	"https://i.imgur.com/t0dRmui.png",
	"https://i.imgur.com/PQlrATE.png",
	"https://i.imgur.com/vzCCxpL.png",
	"https://i.imgur.com/0EJdgP9.png",
	"https://i.imgur.com/FSwatv4.png",
	"https://i.imgur.com/4fGDdFC.png",
	"https://i.imgur.com/aJE2Zqm.png",
	"https://i.imgur.com/HRdLRYD.png",
	"https://i.imgur.com/jWJ7uiQ.png",
	"https://i.imgur.com/QN8NN4C.png",
	"https://i.imgur.com/zwUGx3N.png",
	"https://i.imgur.com/f5193n8.png",
	"https://i.imgur.com/AF5qXN7.png",
	"https://i.imgur.com/s9Q1wdF.png",
	"https://i.imgur.com/KdqFkbN.png",
	"https://i.imgur.com/XtFQEjt.png",
	"https://i.imgur.com/fT0XtFO.png",
	"https://i.imgur.com/3GoFejH.png",
	"https://i.imgur.com/knDfArZ.png",
	"https://i.imgur.com/du5Vg2f.png",
	"https://i.imgur.com/CqHG3vi.png",
	"https://i.imgur.com/SIeipPk.png",
	"https://i.imgur.com/chTbShM.png",
	"https://i.imgur.com/Ry49Hwe.png",
	"https://i.imgur.com/lTAp4be.png",
	"https://i.imgur.com/mxTiMKX.png",
	"https://i.imgur.com/cJuRFiD.png",
	"https://i.imgur.com/vlWA353.png",
	"https://i.imgur.com/3NBHhos.png",
	"https://i.imgur.com/BP9i6ix.png",
	"https://i.imgur.com/4DJ0eHR.png",
	"https://i.imgur.com/6KLF0Ov.png",
	"https://i.imgur.com/GOq0lzh.png",
	"https://i.imgur.com/wJJU9gR.png",
	"https://i.imgur.com/HHqDJ2l.png"
]

function initImages()
{
	var imgs = shuffle(IMGS);

	for (var image of imgs) {
		var div = document.createElement("div");

		var img = document.createElement("img");
		img.src = image;
		img.className = "resize"

		div.appendChild(img);
		document.getElementById("main").appendChild(div);
	}
}

function shuffle(array) 
{
	var currentIndex = array.length, temporaryValue, randomIndex;
  
	while (0 !== currentIndex) 
	{
		randomIndex = Math.floor(Math.random() * currentIndex);
		currentIndex -= 1;
  
	  	temporaryValue = array[currentIndex];
	  	array[currentIndex] = array[randomIndex];
	  	array[randomIndex] = temporaryValue;
	}
  
	return array;
}

document.addEventListener('DOMContentLoaded', function() 
{
	initImages();
}, false);