// Render the displayed pass itself, so the downloaded copy retains every trip value.
export async function saveTicket(svg:SVGSVGElement,filename:string){
 const source=new XMLSerializer().serializeToString(svg)
 const url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}))
 try{
   const image=new Image()
   image.src=url
   await image.decode()
   const canvas=document.createElement('canvas')
   const h=svg.viewBox.baseVal.height
   canvas.width=1200
   canvas.height=(h+80)*3
   const g=canvas.getContext('2d')!
   g.scale(3,3)
   g.fillStyle='#060606'
   g.fillRect(0,0,400,h+80)
   g.fillStyle='#f2f1ed'
   g.font='18px Helvetica, sans-serif'
   g.fillText('R E L A T I V E .',23,34)
   g.drawImage(image,22,54,356,h)
   const link=document.createElement('a')
   link.download=filename
   link.href=canvas.toDataURL('image/png')
   link.click()
 }finally{URL.revokeObjectURL(url)}
}
