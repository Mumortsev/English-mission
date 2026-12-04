// Deliberately small, escaped renderer for the textbook's Markdown subset.
export const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export function slug(s) {
  return s.toLowerCase().replace(/<[^>]*>/g,'').replace(/[^\p{L}\p{N}\p{M}_ -]/gu,'').replace(/ /g,'-');
}
export function inline(s,resolve) {
  const pattern=/(\x60[^\x60\n]+\x60|\[[^\]\n]+\]\([^) \n]+(?:#[^)\n]*)?\)|\*\*[^*\n]+\*\*|\*[^*\n]+\*|__[^_\n]+__|~~[^~\n]+~~)/g;
  let result='',last=0;
  for(const m of s.matchAll(pattern)){
    result+=esc(s.slice(last,m.index));const token=m[0];
    if(token.startsWith('\x60'))result+='<code>'+esc(token.slice(1,-1))+'</code>';
    else if(token.startsWith('[')){
      const parts=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      const label=inline(parts[1],resolve),url=resolve(parts[2]);
      if(!url) result+=label;
      else if(/\.mp3(?:$|[?#])/i.test(url))result+='<span class="audio-block"><span class="audio-title">'+label+'</span><audio controls preload="none" src="'+esc(url)+'"></audio><a class="audio-link" href="'+esc(url)+'">Открыть аудиофайл отдельно</a></span>';
      else result+='<a href="'+esc(url)+'">'+label+'</a>';
    }else{
      const strong=token.startsWith('**')||token.startsWith('__'),strike=token.startsWith('~~'),n=strong||strike?2:1,tag=strong?'strong':strike?'s':'em';
      result+='<'+tag+'>'+inline(token.slice(n,-n),resolve)+'</'+tag+'>';
    }
    last=m.index+token.length;
  }
  return result+esc(s.slice(last));
}
const cells=s=>s.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
const divider=s=>/^\s*\|?[\s:|-]+\|?\s*$/.test(s)&&s.includes('-')&&s.includes('|');
export function renderMarkdown(markdown,resolve=x=>x.startsWith('#')||/^https?:\/\//i.test(x)?x:null){
  // Inline details tags occur in the entry module. Normalize only the supported tags.
  const lines=markdown.replace(/\r\n/g,'\n').replace(/<details>\s*<summary>/g,'<details>\n<summary>').replace(/<\/summary>\s*<\/details>/g,'</summary>\n</details>').split('\n');
  const used=new Map();let out=[],i=0,depth=0,paragraph=[];
  const flush=()=>{if(paragraph.length){out.push('<p>'+paragraph.map(s=>inline(s,resolve)).join('<br>')+'</p>');paragraph=[];}};
  while(i<lines.length){
    const l=lines[i],t=l.trim();
    if(!t){flush();i++;continue;}
    if(/^~~~|^\x60{3}/.test(t)){
      flush();const fence=t.slice(0,3);let code=[];i++;
      while(i<lines.length&&!lines[i].trim().startsWith(fence))code.push(lines[i++]);
      if(i<lines.length)i++;out.push('<pre><code>'+esc(code.join('\n'))+'</code></pre>');continue;
    }
    if(t==='<details>'){flush();depth++;out.push('<details>');i++;continue;}
    if(t==='</details>'){flush();if(depth){out.push('</details>');depth--;}i++;continue;}
    const summary=/^<summary>(.*?)<\/summary>$/.exec(t);
    if(summary&&depth){flush();out.push('<summary>'+inline(summary[1],resolve)+'</summary>');i++;continue;}
    const h=/^(#{1,6})\s+(.+)$/.exec(t);
    if(h){flush();const key=slug(h[2]),n=used.get(key)||0;used.set(key,n+1);
      const id=key+(n?'-'+n:'');out.push('<h'+h[1].length+' id="'+esc(id)+'">'+inline(h[2],resolve)+'</h'+h[1].length+'>');i++;continue;}
    if(/^(?:---+|\*\*\*+|___+)$/.test(t)){flush();out.push('<hr>');i++;continue;}
    if(t.startsWith('|')&&i+1<lines.length&&divider(lines[i+1])){
      flush();const header=cells(t);i+=2;let rows=[];
      while(i<lines.length&&lines[i].trim().startsWith('|'))rows.push(cells(lines[i++]));
      out.push('<div class="table-wrap" tabindex="0" role="region" aria-label="Учебная таблица"><table><thead><tr>'+header.map(c=>'<th scope="col">'+inline(c,resolve)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+inline(c,resolve)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue;
    }
    const list=/^(\s*)([-+*]|\d+\.)\s+(.+)$/.exec(l);
    if(list){flush();const ordered=/\d/.test(list[2]),tag=ordered?'ol':'ul',start=ordered?parseInt(list[2]):1;out.push('<'+tag+(ordered&&start!==1?' start="'+start+'"':'')+'>');
      while(i<lines.length){const item=/^(\s*)([-+*]|\d+\.)\s+(.+)$/.exec(lines[i]);if(!item||/\d/.test(item[2])!==ordered)break;
        out.push('<li'+(ordered?' value="'+parseInt(item[2])+'"':'')+'>'+inline(item[3],resolve)+'</li>');i++;}
      out.push('</'+tag+'>');continue;
    }
    if(t.startsWith('> ')){flush();out.push('<blockquote>'+inline(t.slice(2),resolve)+'</blockquote>');i++;continue;}
    paragraph.push(l);i++;
  }
  flush();while(depth-->0)out.push('</details>');return out.join('\n');
}
