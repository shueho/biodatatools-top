

function getGeneticCodeString (type) {








	if ((type.toLowerCase() == "standard") || (type.toLowerCase() == "transl_table=1")) {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]|[tu]ga|[tu][agr]a/=*";
	}










	if (type.toLowerCase() == "transl_table=2") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][tcuy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu][agr]/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]|ag[agr]/=*";
	}











	if (type.toLowerCase() == "transl_table=3") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][tcuy]/=I," +
	    "/aa[agr]/=K," +
	    "/[tu][tu][agr]/=L," +
	    "/a[tu][agr]/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]|c[tu][acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}









	if (type.toLowerCase() == "transl_table=4") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}









	if (type.toLowerCase() == "transl_table=5") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][tcuy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu][agr]/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[acgturyswkmbdhvn]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}









	if (type.toLowerCase() == "transl_table=6") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]|[tu]a[agr]|[tcuy]a[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]ga/=*";
	}










	if (type.toLowerCase() == "transl_table=9") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aag/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[atcuwmhy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[acgturyswkmbdhvn]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}










	if (type.toLowerCase() == "transl_table=10") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[atcuwmhy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}








	
	if (type.toLowerCase() == "transl_table=11") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]|[tu]ga|[tu][agr]a/=*";
	}










	if (type.toLowerCase() == "transl_table=12") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][atcuwmhy]|[tu][tu][agr]|[ctuy][tu]a/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]|c[tu]g/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]|[tu]ga|[tu][agr]a/=*";
	}










	if (type.toLowerCase() == "transl_table=13") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]|ag[agr]|[agr]g[agr]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][tcuy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu][agr]/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}









	if (type.toLowerCase() == "transl_table=14") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aag/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[atcuwmhy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[acgturyswkmbdhvn]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[atcuwmhy]/=Y," +
	    "/[tu]ag/=*";
	}









	if (type.toLowerCase() == "transl_table=15") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]|[tu]ag|[tcuy]ag/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu][agr]a/=*";
	}









	if (type.toLowerCase() == "transl_table=16") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]|[tu]ag|[tu][atuw]g/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu][agr]a/=*";
	}









	if (type.toLowerCase() == "transl_table=21") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][tcuy]/=I," +
	    "/aag/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]/=L," +
	    "/a[tu][agr]/=M," +
	    "/aa[atcuwmhy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[acgturyswkmbdhvn]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]g[agr]/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]/=*";
	}










	if (type.toLowerCase() == "transl_table=22") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[tu][tu][agr]|[ctuy][tu][agr]|[tu]ag|[tu][atuw]g/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[cgtyskb]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu][agcrsmv]a/=*";
	}










	if (type.toLowerCase() == "transl_table=23") {
	    return "/gc[acgturyswkmbdhvn]/=A," +
	    "/[tu]g[ctuy]/=C," +
	    "/ga[tcuy]/=D," +
	    "/ga[agr]/=E," +
	    "/[tu][tu][tcuy]/=F," +
	    "/gg[acgturyswkmbdhvn]/=G," +
	    "/ca[tcuy]/=H," +
	    "/a[tu][atcuwmhy]/=I," +
	    "/aa[agr]/=K," +
	    "/c[tu][acgturyswkmbdhvn]|[ctuy][tu]g/=L," +
	    "/a[tu]g/=M," +
	    "/aa[tucy]/=N," +
	    "/cc[acgturyswkmbdhvn]/=P," +
	    "/ca[agr]/=Q," +
	    "/cg[acgturyswkmbdhvn]|ag[agr]|[cam]g[agr]/=R," +
	    "/[tu]c[acgturyswkmbdhvn]|ag[ct]/=S," +
	    "/ac[acgturyswkmbdhvn]/=T," +
	    "/g[tu][acgturyswkmbdhvn]/=V," +
	    "/[tu]gg/=W," +
	    "/[tu]a[ctuy]/=Y," +
	    "/[tu]a[agr]|[tu]ga|[tu][agtrwkd]a/=*";
	}

	return true;
}