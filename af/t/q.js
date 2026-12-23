(()=>{let t=0,n=0;while(t<60){t+=.02;if(__app.paso(.02))n++;else if(!n||t>1)break}return [t,n]})()
