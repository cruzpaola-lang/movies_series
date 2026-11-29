(function(){
  var KEY = 'peliculas.v1';
  var CKEY = 'cronologias.v1';
  var TYPE_LABEL = {pelicula:'Película', serie:'Serie'};
  var movies = [];
  var cronos = [];
  try { movies = JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ movies = []; }
  try { cronos = JSON.parse(localStorage.getItem(CKEY)) || []; } catch(e){ cronos = []; }
  movies.forEach(function(m){
    if (m.tipo === 'saga') m.tipo = 'pelicula';
    if (m.seqOf) delete m.seqOf;
  });

  var filters = { q:'', cat:'todos', genre:null, sort:'nuevo' };
  var editingId = null;
  var editingCronoId = null;
  var pendingImage = '';
  var pendingCronoImg = '';
  var openCronoId = null;

  var $ = function(id){ return document.getElementById(id); };
  var grid=$('grid'), overlay=$('overlay'), form=$('movieForm'),
      starInput=$('starInput'), toast=$('toast'),
      cronoOverlay=$('cronoOverlay');

  function save(){ localStorage.setItem(KEY, JSON.stringify(movies)); }
  function saveCronos(){ localStorage.setItem(CKEY, JSON.stringify(cronos)); }

  function esc(s){
    return String(s||'').replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  function readImageScaled(file, cb){
    var reader = new FileReader();
    reader.onload = function(ev){
      var img = new Image();
      img.onload = function(){
        var max = 800, w = img.width, h = img.height;
        if (w > max){ h = Math.round(h * max / w); w = max; }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function filtered(){
    var q = filters.q.toLowerCase();
    var list = movies.filter(function(m){
      if (filters.cat !== 'todos' && m.tipo !== filters.cat) return false;
      if (filters.genre && m.genero !== filters.genre) return false;
      if (q && (m.titulo+' '+(m.genero||'')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (filters.sort === 'rating') list.sort(function(a,b){ return b.rating - a.rating; });
    else if (filters.sort === 'az') list.sort(function(a,b){ return a.titulo.localeCompare(b.titulo,'es'); });
    else list.sort(function(a,b){ return b.id - a.id; });
    return list;
  }

  function starsHTML(r){
    var h = '';
    for (var i=1;i<=5;i++) h += '<span class="'+(i<=r?'':'off')+'">&#9733;</span>';
    return h;
  }

  var FILM_SVG = '<svg class="no-img" viewBox="0 0 24 24"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4h-4z"/></svg>';

  function cardHTML(m){
    var img = m.img
      ? '<img src="'+m.img+'" alt="'+esc(m.titulo)+'" loading="lazy">'
      : FILM_SVG;
    var review = m.resena ? '<p class="review" title="'+esc(m.resena)+'">'+esc(m.resena)+'</p>' : '';
    return '<article class="card" data-id="'+m.id+'">'+
      '<div class="poster">'+img+
        '<div class="poster-tags">'+
          '<span class="type-badge">'+(TYPE_LABEL[m.tipo]||'Película')+'</span>'+
          (m.tipo==='serie' && m.estado
            ? '<span class="status-badge '+(m.estado==='emision'?'emision':'finalizada')+'">'+
              (m.estado==='emision'?'En emisión':'Finalizada')+'</span>'
            : '')+
        '</div>'+
        '<div class="card-actions">'+
          '<button class="icon-btn edit" title="Editar" data-act="edit"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>'+
          '<button class="icon-btn del" title="Eliminar" data-act="del"><svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>'+
        '</div>'+
      '</div>'+
      '<div class="card-body">'+
        '<h3 data-title="'+esc(m.titulo)+'"><span class="t">'+esc(m.titulo)+'</span></h3>'+
        '<div class="chips">'+(m.genero ? '<span class="chip">'+esc(m.genero)+'</span>' : '')+'</div>'+
        '<div class="stars">'+starsHTML(m.rating)+'</div>'+
        review+
      '</div>'+
    '</article>';
  }

  function cronListHTML(c){
    var h = '';
    if (c.ids.length){
      h += '<ol class="crono-ol">';
      c.ids.forEach(function(mid, i){
        var m = movies.find(function(x){ return x.id === mid; });
        if (!m) return;
        h += '<li class="crono-li">'+
          '<span class="crono-num">'+(i+1)+'</span>'+
          '<span class="crono-movie">'+esc(m.titulo)+'</span>'+
          (m.img
            ? '<img class="crono-pop" src="'+m.img+'" alt="">'
            : '<div class="crono-pop crono-pop-empty">'+
                '<svg class="no-img" viewBox="0 0 24 24"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4h-4z"/></svg>'+
              '</div>')+
          '<span class="crono-li-actions">'+
            '<button class="mini-btn" title="Subir" data-cact="up" data-cid="'+c.id+'" data-mid="'+mid+'">&#8593;</button>'+
            '<button class="mini-btn" title="Bajar" data-cact="down" data-cid="'+c.id+'" data-mid="'+mid+'">&#8595;</button>'+
            '<button class="mini-btn del" title="Quitar" data-cact="remove" data-cid="'+c.id+'" data-mid="'+mid+'">&#10005;</button>'+
          '</span>'+
        '</li>';
      });
      h += '</ol>';
    } else {
      h += '<p class="crono-empty">Aún no hay películas en esta cronología.</p>';
    }
    var opts = '<option value="">Elegir película registrada...</option>';
    movies.forEach(function(m){
      if (c.ids.indexOf(m.id) !== -1) return;
      opts += '<option value="'+m.id+'">'+esc(m.titulo)+'</option>';
    });
    h += '<div class="crono-addmovie">'+
        '<select id="cronoSel-'+c.id+'">'+opts+'</select>'+
        '<button class="btn primary" data-cact="addmovie" data-cid="'+c.id+'">Agregar</button>'+
      '</div>'+
      '<div class="crono-foot">'+
        '<button class="btn" data-cact="editcrono" data-cid="'+c.id+'">Editar</button>'+
        '<button class="btn danger" data-cact="delcrono" data-cid="'+c.id+'">Eliminar cronología</button>'+
      '</div>';
    return h;
  }

  function renderCronos(){
    var q = filters.q.toLowerCase();
    var list = cronos.filter(function(c){ return !q || c.titulo.toLowerCase().indexOf(q) !== -1; });
    $('resultCount').textContent = '(' + list.length + ')';

    if (!cronos.length){
      grid.innerHTML = '<div class="empty">'+FILM_SVG+
        '<h3>No hay cronologías</h3><p>Crea una cronología para ordenar tus películas y sus continuaciones.</p>'+
        '<button class="btn primary" data-cact="newcrono">Crear cronología</button></div>';
      return;
    }

    var html = '<button class="crono-add" data-cact="newcrono">+ Nueva cronología</button>';
    list.forEach(function(c){
      var open = openCronoId === c.id;
      html += '<div class="crono-item">'+
        '<div class="crono-tag'+(open?' open':'')+'" data-crono="'+c.id+'">'+
          (c.img
            ? '<img class="crono-img" src="'+c.img+'" alt="">'
            : '<span class="crono-img crono-img-empty">'+FILM_SVG+'</span>')+
          '<div class="crono-info">'+
            '<span class="crono-name">'+esc(c.titulo)+'</span>'+
            '<span class="crono-count">'+c.ids.length+' '+(c.ids.length===1?'película':'películas')+'</span>'+
          '</div>'+
          '<svg class="crono-chev" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>'+
        '</div>'+
        '<div class="crono-list"'+(open?'':' hidden')+'>'+
          cronListHTML(c)+
        '</div>'+
      '</div>';
    });
    grid.innerHTML = html;
  }

  function render(){
    $('cTodos').textContent = movies.length;
    $('cPelicula').textContent = movies.filter(function(m){return m.tipo==='pelicula';}).length;
    $('cSerie').textContent = movies.filter(function(m){return m.tipo==='serie';}).length;
    $('cCrono').textContent = cronos.length;
    $('statTotal').textContent = movies.length;
    $('statAvg').textContent = movies.length
      ? (movies.reduce(function(s,m){return s+m.rating;},0)/movies.length).toFixed(1)
      : '-';

    var genres = {};
    movies.forEach(function(m){ if (m.genero) genres[m.genero] = (genres[m.genero]||0)+1; });
    var gKeys = Object.keys(genres).sort(function(a,b){ return genres[b]-genres[a]; });
    var gHtml = '';
    gKeys.forEach(function(g){
      gHtml += '<button class="genre-chip'+(filters.genre===g?' active':'')+'" data-g="'+esc(g)+'">'+
               esc(g)+' ('+genres[g]+')</button>';
    });
    $('genreWrap').innerHTML = gKeys.length ? gHtml : '<span class="genre-empty">Aún no hay géneros</span>';

    var isCrono = filters.cat === 'cronologias';
    $('sortSelect').style.display = isCrono ? 'none' : '';
    var titles = {todos:'Todos', pelicula:'Películas', serie:'Series', cronologias:'Cronologías'};
    var t = titles[filters.cat] || 'Todos';
    if (filters.genre && !isCrono) t += ' · ' + filters.genre;
    $('resultTitle').firstChild.textContent = t;

    if (isCrono){ renderCronos(); return; }

    var list = filtered();
    $('resultCount').textContent = '(' + list.length + ')';

    if (!list.length){
      var msg = movies.length
        ? '<h3>Sin resultados</h3><p>Prueba con otra búsqueda o filtro.</p>'
        : '<h3>Aún no hay títulos guardados</h3><p>Empieza tu colección agregando la primera película o serie que hayas visto.</p>';
      grid.innerHTML = '<div class="empty">'+FILM_SVG+msg+
        '<button class="btn primary" onclick="document.getElementById(\'openAdd\').click()">Agregar tu primer título</button></div>';
      return;
    }

    grid.innerHTML = list.map(cardHTML).join('');
  }

  function openModal(edit){
    editingId = edit ? edit.id : null;
    $('modalTitle').innerHTML = edit ? 'Editar <span>título</span>' : 'Agregar <span>título</span>';
    $('fTitle').value = edit ? edit.titulo : '';
    $('fGenre').value = edit ? (edit.genero||'') : '';
    $('fReview').value = edit ? (edit.resena||'') : '';
    $('fImageURL').value = '';
    setType(edit ? edit.tipo : 'pelicula');
    setStatus(edit && edit.estado ? edit.estado : 'emision');
    setStars(edit ? edit.rating : 0);
    $('ratingErr').style.display = 'none';
    setImage(edit ? (edit.img||'') : '');
    overlay.classList.add('open');
    setTimeout(function(){ $('fTitle').focus(); }, 60);
  }
  function closeModal(){
    overlay.classList.remove('open');
    editingId = null;
    form.reset();
    pendingImage = '';
  }

  function setType(t){
    var btns = $('typeSeg').querySelectorAll('button');
    btns.forEach(function(b){ b.classList.toggle('active', b.dataset.type === t); });
    $('typeSeg').dataset.value = t;
    $('statusField').style.display = (t === 'serie') ? '' : 'none';
  }
  function setStatus(s){
    var seg = $('statusSeg');
    seg.dataset.value = s;
    seg.querySelectorAll('button').forEach(function(b){
      b.classList.remove('active','active-emi','active-fin');
      if (b.dataset.status === s){
        b.classList.add('active', s === 'emision' ? 'active-emi' : 'active-fin');
      }
    });
  }
  function setStars(n){
    starInput.dataset.value = n;
    starInput.querySelectorAll('button').forEach(function(b){
      b.classList.toggle('on', Number(b.dataset.v) <= n);
    });
  }
  function setImage(src){
    pendingImage = src || '';
    var prev = $('imgPreview');
    if (src){
      prev.src = src; prev.style.display = 'block';
      $('pickLabel').style.display = 'none';
      $('imgRemove').style.display = 'inline';
    } else {
      prev.removeAttribute('src'); prev.style.display = 'none';
      $('pickLabel').style.display = 'inline-block';
      $('imgRemove').style.display = 'none';
    }
  }

  function openCronoModal(c){
    editingCronoId = c ? c.id : null;
    $('cronoModalTitle').innerHTML = c ? 'Editar <span>cronología</span>' : 'Nueva <span>cronología</span>';
    $('cTitle').value = c ? c.titulo : '';
    $('cronoImgURL').value = '';
    setCronoImage(c ? (c.img||'') : '');
    cronoOverlay.classList.add('open');
    setTimeout(function(){ $('cTitle').focus(); }, 60);
  }
  function closeCronoModal(){
    cronoOverlay.classList.remove('open');
    editingCronoId = null;
    $('cronoForm').reset();
    pendingCronoImg = '';
  }
  function setCronoImage(src){
    pendingCronoImg = src || '';
    var prev = $('cronoImgPreview');
    if (src){
      prev.src = src; prev.style.display = 'block';
      $('cronoPickLabel').style.display = 'none';
      $('cronoImgRemove').style.display = 'inline';
    } else {
      prev.removeAttribute('src'); prev.style.display = 'none';
      $('cronoPickLabel').style.display = 'inline-block';
      $('cronoImgRemove').style.display = 'none';
    }
  }

  $('openAdd').addEventListener('click', function(){ openModal(null); });
  $('closeModal').addEventListener('click', closeModal);
  $('cancelBtn').addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ closeModal(); closeCronoModal(); }
  });

  $('typeSeg').addEventListener('click', function(e){
    var b = e.target.closest('button');
    if (b) setType(b.dataset.type);
  });

  $('statusSeg').addEventListener('click', function(e){
    var b = e.target.closest('button');
    if (b) setStatus(b.dataset.status);
  });

  starInput.addEventListener('mouseover', function(e){
    var b = e.target.closest('button'); if (!b) return;
    var v = Number(b.dataset.v);
    starInput.querySelectorAll('button').forEach(function(x){
      x.classList.toggle('on', Number(x.dataset.v) <= v);
    });
  });
  starInput.addEventListener('mouseout', function(){
    var v = Number(starInput.dataset.value);
    starInput.querySelectorAll('button').forEach(function(x){
      x.classList.toggle('on', Number(x.dataset.v) <= v);
    });
  });
  starInput.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    setStars(Number(b.dataset.v));
    $('ratingErr').style.display = 'none';
  });

  $('fImageFile').addEventListener('change', function(){
    var file = this.files[0];
    if (!file) return;
    readImageScaled(file, function(dataUrl){ setImage(dataUrl); });
    this.value = '';
  });
  $('fImageURL').addEventListener('input', function(){
    setImage(this.value.trim());
  });
  $('imgRemove').addEventListener('click', function(){ setImage(''); });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var title = $('fTitle').value.trim();
    var rating = Number(starInput.dataset.value);
    if (!title) return;
    if (!rating){ $('ratingErr').style.display = 'block'; return; }

    var url = $('fImageURL').value.trim();
    var img = pendingImage || url;
    var tipo = $('typeSeg').dataset.value || 'pelicula';
    var estado = (tipo === 'serie') ? $('statusSeg').dataset.value : null;

    if (editingId){
      var m = movies.find(function(x){ return x.id === editingId; });
      if (m){
        m.titulo = title;
        m.tipo = tipo;
        m.estado = estado;
        m.genero = $('fGenre').value.trim();
        m.rating = rating;
        m.resena = $('fReview').value.trim();
        m.img = img;
      }
      showToast('Título actualizado');
    } else {
      movies.push({
        id: Date.now() + Math.floor(Math.random()*1000),
        titulo: title,
        tipo: tipo,
        estado: estado,
        genero: $('fGenre').value.trim(),
        rating: rating,
        resena: $('fReview').value.trim(),
        img: img
      });
      showToast('Título guardado');
    }
    save();
    if (filters.genre && !movies.some(function(m){ return m.genero === filters.genre; })) filters.genre = null;
    render();
    closeModal();
  });

  $('cronoImgFile').addEventListener('change', function(){
    var file = this.files[0];
    if (!file) return;
    readImageScaled(file, function(dataUrl){ setCronoImage(dataUrl); });
    this.value = '';
  });
  $('cronoImgURL').addEventListener('input', function(){
    setCronoImage(this.value.trim());
  });
  $('cronoImgRemove').addEventListener('click', function(){ setCronoImage(''); });
  $('cronoClose').addEventListener('click', closeCronoModal);
  $('cronoCancel').addEventListener('click', closeCronoModal);
  cronoOverlay.addEventListener('click', function(e){ if (e.target === cronoOverlay) closeCronoModal(); });

  $('cronoForm').addEventListener('submit', function(e){
    e.preventDefault();
    var t = $('cTitle').value.trim();
    if (!t) return;
    var img = pendingCronoImg || $('cronoImgURL').value.trim();
    if (editingCronoId){
      var c = cronos.find(function(x){ return x.id === editingCronoId; });
      if (c){ c.titulo = t; c.img = img; }
      showToast('Cronología actualizada');
    } else {
      cronos.push({
        id: Date.now() + Math.floor(Math.random()*1000),
        titulo: t,
        img: img,
        ids: []
      });
      showToast('Cronología creada');
    }
    saveCronos();
    closeCronoModal();
    render();
  });

  function handleCronoAction(act, el){
    var cid = el.dataset.cid ? Number(el.dataset.cid) : null;
    var c = cid ? cronos.find(function(x){ return x.id === cid; }) : null;
    if (act === 'newcrono'){ openCronoModal(null); return; }
    if (!c) return;
    if (act === 'addmovie'){
      var sel = document.getElementById('cronoSel-'+c.id);
      var mid = sel && sel.value ? Number(sel.value) : null;
      if (!mid){ showToast('Elige una película primero'); return; }
      c.ids.push(mid);
      saveCronos(); render();
      showToast('Película agregada a la cronología');
    } else if (act === 'up' || act === 'down'){
      var mid = Number(el.dataset.mid);
      var i = c.ids.indexOf(mid);
      var j = act === 'up' ? i-1 : i+1;
      if (i === -1 || j < 0 || j >= c.ids.length) return;
      var tmp = c.ids[i]; c.ids[i] = c.ids[j]; c.ids[j] = tmp;
      saveCronos(); render();
    } else if (act === 'remove'){
      var mid2 = Number(el.dataset.mid);
      c.ids = c.ids.filter(function(x){ return x !== mid2; });
      saveCronos(); render();
    } else if (act === 'editcrono'){
      openCronoModal(c);
    } else if (act === 'delcrono'){
      if (confirm('¿Eliminar la cronología "' + c.titulo + '"?')){
        cronos = cronos.filter(function(x){ return x.id !== c.id; });
        if (openCronoId === c.id) openCronoId = null;
        saveCronos(); render();
        showToast('Cronología eliminada');
      }
    }
  }

  grid.addEventListener('click', function(e){
    var cact = e.target.closest('[data-cact]');
    if (cact){ handleCronoAction(cact.dataset.cact, cact); return; }

    var tag = e.target.closest('.crono-tag');
    if (tag){
      var tid = Number(tag.dataset.crono);
      openCronoId = (openCronoId === tid) ? null : tid;
      render();
      return;
    }

    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var card = e.target.closest('.card');
    if (!card) return;
    var id = Number(card.dataset.id);
    var m = movies.find(function(x){ return x.id === id; });
    if (!m) return;
    if (btn.dataset.act === 'del'){
      if (confirm('¿Eliminar "' + m.titulo + '" de tu colección?')){
        movies = movies.filter(function(x){ return x.id !== id; });
        cronos.forEach(function(c){ c.ids = c.ids.filter(function(x){ return x !== id; }); });
        save(); saveCronos();
        if (filters.genre && !movies.some(function(x){ return x.genero === filters.genre; })) filters.genre = null;
        render();
        showToast('Título eliminado');
      }
    } else if (btn.dataset.act === 'edit'){
      openModal(m);
    }
  });

  $('searchInput').addEventListener('input', function(){
    filters.q = this.value.trim();
    render();
  });

  $('catList').addEventListener('click', function(e){
    var b = e.target.closest('.cat-btn');
    if (!b) return;
    filters.cat = b.dataset.cat;
    if (filters.cat === 'cronologias') filters.genre = null;
    document.querySelectorAll('.cat-btn').forEach(function(x){
      x.classList.toggle('active', x === b);
    });
    render();
  });

  $('genreWrap').addEventListener('click', function(e){
    var b = e.target.closest('.genre-chip');
    if (!b) return;
    if (filters.cat === 'cronologias'){
      filters.cat = 'todos';
      document.querySelectorAll('.cat-btn').forEach(function(x){
        x.classList.toggle('active', x.dataset.cat === 'todos');
      });
    }
    filters.genre = (filters.genre === b.dataset.g) ? null : b.dataset.g;
    render();
  });

  $('sortSelect').addEventListener('change', function(){
    filters.sort = this.value;
    render();
  });

  render();
})();
