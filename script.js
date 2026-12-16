(function(){
  'use strict';
  var PHONE_HTML = '<a href="tel:+441902333319">01902 333319</a>';
  // Opening hours (minutes from midnight). 0 = Sunday
  var HOURS = {0:[1020,1350],1:[1020,1350],2:[1020,1350],3:[1020,1350],4:[1020,1350],5:[1020,1380],6:[1020,1380]};
  var DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function t(m){var h=Math.floor(m/60),mi=m%60,ap=h>=12?'pm':'am';var hh=h%12||12;return hh+':'+(mi<10?'0':'')+mi+ap;}
  var now = new Date(), d = now.getDay(), mins = now.getHours()*60+now.getMinutes(), h = HOURS[d];
  var status;
  if (mins < h[0]) status = 'Opens today at ' + t(h[0]);
  else if (mins < h[1]) status = 'Open now until ' + t(h[1]);
  else status = 'Closed now - opens ' + DAYS[(d+1)%7] + ' at ' + t(HOURS[(d+1)%7][0]);
  document.querySelectorAll('[data-today-hours]').forEach(function(el){el.textContent = DAYS[d] + ': ' + t(h[0]) + ' - ' + t(h[1]);});
  document.querySelectorAll('[data-open-status]').forEach(function(el){el.textContent = status;});
  document.querySelectorAll('tr[data-day="'+d+'"]').forEach(function(r){r.classList.add('is-today');});

  // Booking form (local only)
  var bf = document.getElementById('booking-form');
  if (bf) {
    var di = bf.querySelector('input[type=date]');
    if (di) { var iso = new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10); di.min = iso; }
    bf.addEventListener('submit', function(e){
      e.preventDefault();
      if (!bf.checkValidity()) { bf.reportValidity(); return; }
      var f = new FormData(bf), msg = bf.querySelector('.form-msg');
      var name = String(f.get('first')||'').replace(/[<>&]/g,'');
      var date = f.get('date') ? new Date(f.get('date')+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}) : '';
      msg.innerHTML = 'Thank you, ' + name + '. Your request for ' + f.get('guests') + ' on ' + date + ' at ' + f.get('time') + ' is ready. To confirm your table, please call us on ' + PHONE_HTML + '.';
      msg.hidden = false; msg.focus();
    });
  }
  var ff = document.getElementById('feedback-form');
  if (ff) {
    ff.addEventListener('submit', function(e){
      e.preventDefault();
      if (!ff.checkValidity()) { ff.reportValidity(); return; }
      var msg = ff.querySelector('.form-msg');
      msg.innerHTML = 'Thank you for your feedback. If you would like a reply, you can also call us on ' + PHONE_HTML + ' or email <a href="mailto:bookingpenntandoori@gmail.com">bookingpenntandoori@gmail.com</a>.';
      msg.hidden = false; msg.focus();
    });
  }

  // Menu
  var root = document.getElementById('menu-root');
  if (!root) return;
  function trad(o){o=o||{};var a=[['Chicken','9.95|11.95'],['Lamb',o.lamb||'10.95|11.95'],['Chicken Tikka','10.95|12.95'],['Lamb Tikka','10.95|13.95'],['Prawn','9.95|11.95'],['King Prawn','14.95'],[o.veg||'Vegetables','9.95']];if(!o.noMush)a.push(['Mushroom','9.95']);return a;}
  function side(main){return [['Side','5.95|6.95'],['Main',main||'9.95']];}
  var TA = function(l){return [l,'4.95|5.95'];};
  var MENU = [
    {id:'papadum',t:'Papadum & Chutney',n:'Served with onion salad and mint sauce.',i:[
      ['Papadum','0.75|1.00'],['Masala Papadum','0.95|1.00'],
      ['Red Onion','',null,[['Small','1.00'],['Large','2.00']]],
      ['Onion Salad','',null,[['Large Bag','2.00']]],
      ['Mint Sauce','',null,[['Small','1.00'],['Large','2.00']]],
      ['Mango Chutney','',null,[['Small','1.00'],['Large','2.00']]],
      ['Lime Pickle','1.00']]},
    {id:'starters',t:'Starters',i:[
      ['Tandoori Chicken','4.95|5.95','On the bone chicken leg or breast.'],
      ['Tikka','',null,[TA('Chicken'),TA('Lamb')]],
      ['Kebab','',null,[TA('Shami'),TA('Reshmi'),TA('Sheek'),TA('Nargis')]],
      ['Tandoori Mixed Kebab','4.95|5.95','Chicken tikka, lamb tikka and sheek kebab.'],
      ['Pakora','','Chicken or potato deep fried in a gram flour coating.',[TA('Chicken'),TA('Aloo (Potatoes)')]],
      ['Tandoori King Prawn','7.95'],
      ['Prawn Cocktail','3.50|3.95'],
      ['Onion Bhajee','3.95'],
      ['Somosa','',null,[['Meat','3.95'],['Vegetable','3.95']]],
      ['Tandoori Fish','7.95','Salmon.'],
      ['Prawn On Puree','4.95|5.95'],
      ['Tandoori Lamb Chops','7.95'],
      ['Chat','',null,[TA('Chicken Tikka'),TA('Aloo')]],
      ['Stuffed Pepper','','Whole green pepper filled with meat, chicken or veg.',[TA('Chicken Tikka'),TA('Lamb'),TA('Vegetable')]],
      ['Laziza','','Wrap.',[TA('Chicken'),TA('Lamb'),TA('Vegetables')]],
      ['Garlic Mushroom','4.50|5.95'],
      ['Tandoori Special','7.95','Chicken tikka, lamb chop and king prawn.'],
      ['King Prawn Puree','7.95']]},
    {id:'grills',t:'Tandoori Grills',i:[
      ['Tikka','','Boneless chicken small pieces cooked in the tandoori oven. Served with fried onion on top, salad and mint sauce.',[['Chicken Main','10.95|12.95'],['Lamb Main','11.95|12.95']]],
      ['Tandoori Chicken','','Young spring chicken marinated in yoghurt with herbs and spices. Cooked on skewers in a clay oven. On the bone, served with salad.',[['Half','10.95|12.95']]],
      ['Chicken Sashlik Main','10.95|12.95','Chunks of marinated chicken thighs, skewered and grilled with onions, tomatoes and peppers. Served with salad.'],
      ['Sizzler Special','12.95','Tandoori mixed grill. Served with nan bread and salad.'],
      ['Tandoori King Prawn Main','14.95','Marinated and spiced, cooked in a clay oven. Served with salad.'],
      ['Tandoori Fish Salmon Main','14.95'],
      ['Chicken Rani','14.95|12.95','Sliced chicken tikka fried with pepper and onions with mixed spices and herbs, served with vegetable pilau rice (dry dish).'],
      ['Nawabi Special','12.95|14.95','Chicken tikka, green peppers, tomatoes and onions (sizzling) served with chef\'s special sauce.'],
      ['Tandoori Lamb Chops Main','13.95']]},
    {id:'house',t:'House Specialities',i:[
      ['Chicken Capsila','12.95|14.95','Succulent strips of chicken breast marinated with fresh herbs and ground spices, slow cooked with diced ginger and green bird\'s eye chillies.'],
      ['Anarkali Bahar','14.95','Tender pieces of diced chicken marinated with fresh herbs and ground spices, simmered in a rich tomato sauce with sliced button mushrooms.'],
      ['Tandoori Mix Special Towla','12.95|14.95','Selection of chicken breast, chicken on the bone, lean lamb and minced lamb seekh kebab marinated in a signature mix of yoghurt and Kashmiri paste with fresh herbs and spices, cooked to perfection in a clay oven. Slow cooked in a rich bhuna sauce complemented with a seasoned boiled egg.'],
      ['Mix Norotoba','14.95','Succulent strips of chicken breast and minced lean lamb marinated with freshly ground spices and herbs, pan-fried with diced ginger in a rich tomato sauce. Served with egg fried rice.'],
      ['Tandoori Mix Masala','12.95|14.95','Selection of chicken breast, chicken on the bone, lean lamb and minced lamb seekh kebab marinated in a signature mix of yoghurt and authentic tikka paste with fresh herbs and spices, cooked to perfection in a clay oven. Slow cooked in a mild creamy sweet whole almond and coconut sauce.'],
      ['Penn Special Salmon','14.95','Two pieces of pan-fried succulent salmon fillets and baby broad beans marinated in special Penn Tandoori sauce, slow cooked to create an exquisitely rich bhuna sauce.'],
      ['Bangladeshi Lamb','12.95|14.95','A fiery Beanibazar curry with lean lamb and fresh herbs slow cooked in a rich sauce with the unique aroma of the Bengali Naga Jolokia chilli.'],
      ['Lamb Shank','18.95','(On the bone) Melt in the mouth tender lamb shank seasoned for 24 hours with fresh herbs and spices, slow cooked in a thick silky sauce with the unique flavours of the native wild orange of Bangladesh (Shatkora).'],
      ['Imtiaz Supreme','12.95|14.95','Spicy hot-fry of chicken breast cubes, onions, green and red bell peppers, baby spinach and fresh bird\'s eye chillies in a rich, spicy sauce.'],
      ['Ayaan Deluxe','12.95|14.95','Melt in the mouth tender lean lamb pieces and Maris Piper potatoes slow cooked in a thick silky sauce with the unique flavours of the native wild orange of Bangladesh (Shatkora).'],
      ['Methi Gosht','12.95|14.95','Lamb cooked with spring onions, tomatoes and ginger with a generous portion of fresh fenugreek, then tempered with garlic and whole roasted Indian spices.'],
      ['Ridwani Daal Prawn','12.95|14.95','Succulent prawns cooked with aromatic mixed spices complemented with red lentils, baby spinach and fresh green bird\'s eye chilli.'],
      ['Mariyam Mayhem','12.95|14.95','Tender chicken breast pieces slow cooked with mixed spices in an authentic Balti dish with melted cheese to provide you with a unique experience.'],
      ['Tandoori King Prawn Badami','14.95','Succulent king prawns in the shell marinated with freshly ground spices and herbs, griddled in a clay oven to perfection and served with a mild creamy coconut and ground pistachio sauce.'],
      ['Tiger Prawn Mossala','14.95','Succulent king prawns in the shell slow cooked in a rich bhuna sauce infused with garlic and freshly ground spices and herbs.'],
      ['Penn Lobsta Bhuna','14.95','Succulent large king prawns cooked with bay leaves in a beautiful aromatic sauce from the Sylhet region of Bangladesh.']]},
    {id:'chefs',t:'Chef\'s Specialities',i:[
      ['Jalfrezi','','A slightly hot dish cooked with a base of onions, methi and various other spices. Garnished with fresh green chillies, bullet chillies, spring onions and tomatoes.',[['Chicken Tikka','10.95|12.95'],['Lamb Tikka','10.95|13.95'],['King Prawn','14.95'],['Vegetables','10.95|12.95'],['Chicken','10.95|12.95'],['Lamb','10.95|12.95'],['Tandoori Chicken','12.95']]],
      ['Mossala','','A most famous and popular dish! Diced marinated chicken cooked in a delicately blended rich and mild sauce made from cream, desiccated coconut and ground nuts.',[['Chicken Tikka','10.95|12.95'],['Lamb Tikka','10.95|13.95'],['King Prawn','14.95'],['Vegetables','9.95'],['Tandoori Chicken','14.95']]],
      ['Tandoori Murghi Mossala','10.95|12.95'],
      ['Keema Peas','10.95|12.95'],
      ['Penn Special','12.95','Chicken, lamb and prawn.'],
      ['Chicken Zafrani','10.95|12.95'],
      ['Tandoori Chicken Bhuna','10.95|12.95'],
      ['Garlic Chilli','',null,[['Chicken','10.95|12.95'],['Lamb','10.95|12.95'],['King Prawn','14.95']]],
      ['Butter','','A silky smooth mild dish cooked with marinated chicken, a touch of butter, coconut, garlic and cream. Contains nuts.',[['Chicken Tikka','12.95|14.95'],['Lamb','12.95|14.95'],['King Prawn','14.95'],['Vegetables','10.95']]],
      ['Chicken Mochamon','10.95|12.95'],
      ['Naga','','Flavoured and fairly hot dish.',[['Chicken Tikka','11.95|12.95'],['Chicken','11.95|12.95'],['Lamb','11.95|12.95'],['Poneer','10.95|11.95'],['King Prawn','14.95']]],
      ['Deshi Butter','','Cooked with bhuna onion and yoghurt, finished with butter. Slightly hot.',[['Chicken Tikka','13.95'],['Lamb','14.95'],['King Prawn','15.95']]]]},
    {id:'traditional',t:'Traditional',i:[
      ['Curry','','Basic spice, medium hot.',trad()],
      ['Bhuna','','Tomato and onion sauce simmered for a considered amount of time until the meat is tender and the sauce is well reduced.',trad({noMush:true})],
      ['Madras','','Prepared with fresh herbs and spices to produce a fairly hot and sour taste.',trad()],
      ['Vindaloo','','Very hot and spicy.',trad()],
      ['Dupiaza','','Crispy chunky cut onions and capsicum dressed in a reduced medium strength onion gravy.',trad()],
      ['Pathia','','A fairly condensed tomato and onion sauce with a squeeze of fresh lemon. Fairly hot with a sweet and sour finish.',trad({veg:'Vegetable'})],
      ['Malaya','','Cooked with pineapple, herbs and spices.',trad()],
      ['Dansak','','Cooked with lentils, spices and green herbs, with a touch of pepper producing a hot and sour taste.',trad()],
      ['Korma','','Sweet, creamy coconut sauce. Contains ground almond nuts.',trad()],
      ['Muglai','','Medium spiced curry, served with egg.',trad()],
      ['Rogon Josh','','Robustly spiced dish with herbs, spices and tomatoes. A classic dish.',trad({lamb:'9.95|11.95'})],
      ['Sagwala','','A medium dish cooked with fresh spinach and garlic with herbs and spices.',[['Chicken','12.95'],['Lamb','12.95'],['Chicken Tikka','12.95'],['Lamb Tikka','13.95'],['Prawn','12.95'],['King Prawn','14.95'],['Vegetable','10.95'],['Mushroom','9.95']]]]},
    {id:'balti',t:'Balti',i:[
      ['Chicken Balti','10.95|12.95'],['Lamb Balti','10.95|11.95'],['Prawn Balti','9.95|11.95'],['King Prawn Balti','14.95'],['Vegetable Balti','9.95'],
      ['Garlic Balti','',null,[['Chicken','10.95|11.95'],['Lamb','10.95|12.95'],['Prawn','10.95|12.95'],['Vegetable','9.95'],['Ponir','10.95'],['Chicken Tikka','10.95|12.95'],['King Prawn','14.95']]],
      ['Sag Balti','',null,[['Chicken','10.95|12.95'],['Lamb','10.95|12.95'],['Prawn','10.95|12.95'],['Vegetable','10.95|9.95'],['King Prawns','14.95']]],
      ['Mushroom Balti','',null,[['Chicken','10.95|11.95'],['Lamb','10.95|12.95'],['Prawn','10.95|12.95'],['Vegetable','10.95|9.95']]],
      ['Chicken Tikka Balti','10.95|12.95'],
      ['Balti King','16.95','Cooked with a mix of chicken, lamb, king prawn and keema with chopped green chilli, garlic and naga sauce. A hot and spicy dish.']]},
    {id:'biryanis',t:'Biryanis',n:'Basmati rice cooked with meat and mild oriental spices, flavoured with saffron and served with vegetable curry.',i:[
      ['Chicken Biryani','10.95|12.95'],['Meat Biryani','10.95|12.95'],['Chicken Tikka Biryani','10.95|12.95'],
      ['Special Biryani','13.95|14.95','A combination of chicken, lamb and prawns cooked with rice, aromatic spices and herbs, finished with a fried egg on top. Presented with lemon, cucumber and tomatoes.'],
      ['King Prawn Biryani','14.95'],['Prawn Biryani','10.95|12.95'],['Vegetable Biryani','9.95|11.95']]},
    {id:'english',t:'English Dishes',n:'Served with French fries, peas and salad.',i:[
      ['Sirloin Steak','18.95','Approx 8oz before cooking, served with fried mushrooms and onion. Rare, medium or well done.'],
      ['Scampi With Tartar Sauce','9.95','Served with chips and salad.'],
      ['Plain Omelette','9.95','Served with chips and salad.'],
      ['Chicken Nuggets & Chips','9.95','Served with salad.'],
      ['Cheese & Omelette','10.50','Served with chips and salad.'],
      ['Mushroom Omelette','9.95'],
      ['Chicken & Chips','11.95','Fried plain chicken breast cubes.'],
      ['Chicken Omelette','11.95']]},
    {id:'sides',t:'Side Dishes',n:'Very palatable and appropriate as an addition to main dishes.',i:[
      ['Vegetable Curry','',null,side()],['Bhindee Bhajee','','Okra.',side()],['Tarka Dahl','','Garlic lentils.',side()],['Chana Bhuna','','Chick peas.',side()],['Mushroom Bhajee','',null,side()],['Sag Bhajee','','Spinach.',side()],['Bombay Aloo','','Spicy potato.',side()],['Cauliflower Bhajee','',null,side()],['Mutor Poneer','','Peas and cheese.',side()],['Aloo Gobi','','Potato and cauliflower.',side()],['Sag Aloo','','Spinach and potato.',side()],['Sag Chana','','Spinach and chickpeas.',side()],['Sag Ponir','','Spinach and cheese.',side('8.95|9.95')],['Masala Sauce','',null,side('8.95|9.95')],['Pathia Sauce Main','5.95|6.95']]},
    {id:'rice',t:'Rice',i:[
      ['Boiled Rice','3.75|2.95'],['Pilau Rice','3.75|3.50'],['Fried Rice','3.95|4.50'],['Egg Fried Rice','3.95|4.50'],['Mushroom Fried Rice','3.95|4.50'],['Mushroom Pilau Rice','3.95|4.50'],['Keema Pilau Rice','3.95|4.50'],['Lemon Rice','3.95|4.50'],['Special Rice','3.95|4.50','Egg and peas.'],['Vegetable Pilau Rice','3.95|4.50'],['Garlic Fried Rice','3.95|4.50'],['Jera Rice','3.95|4.50','Cumin seed and onion.'],['Peas Pilau Rice','3.75|4.50'],['Coconut Rice','4.50']]},
    {id:'sundries',t:'Sundries',i:[
      ['Nan','3.50|2.95'],['Keema Nan','3.50'],['Peshwari Nan','3.50'],['Garlic Nan','3.50'],['Cheese Nan','3.50'],['Chilli Nan','3.50'],['Coriander Nan','3.50'],['Chips','2.95'],['Masala Chips','3.50'],['Cheese & Keema Nan','4.50'],['Fresh Raitha','1.95','Yoghurt with cucumber, onions and herbs.'],['Fresh Doi','1.75','Plain yoghurt.'],['Chapati','2.50','Wholemeal thin bread.'],['Tandoori Roti','2.95','Wholemeal bread.'],['Cheese & Garlic Nan','4.50'],['Garlic & Coriander Nan','3.50'],['Cheese & Onion Nan','3.50'],['Stuffed Paratha','3.50']]},
    {id:'cold',t:'Cold Food',i:[
      ['Mint Sauce','',null,[['Small','1.00'],['Large','2.00']]],
      ['Onion Salad','',null,[['Large','2.00']]],
      ['Red Onion','',null,[['Small','1.00'],['Large','2.00']]],
      ['Lime Pickle','1.00'],['Green Salad','2.00'],
      ['Deshi Salad','3.95','Mixed salad with green chilli and red onion.'],
      ['Chana Salad','7.95','Mixed salad with chana and mint dressing.'],
      ['Ponner Salad','7.95','Mixed salad, onion, ponner cheese and salad dressing.'],
      ['Chicken Tikka Salad','11.95','Mixed salad, onion, chicken tikka and cocktail sauce.'],
      ['Prawn Cocktail','3.95']]},
    {id:'drinks',t:'Soft Drinks',i:[
      ['Coca Cola','',null,[['200ml Bottle','2.00'],['1.5l Bottle','3.95']]],
      ['Diet Coke','',null,[['200ml Bottle','2.00'],['Pint','3.95'],['Bottle Large','3.95']]],
      ['Lemonade','',null,[['200ml Bottle','2.00'],['Pint','3.95'],['1.5l Bottle','3.95']]],
      ['Bottle Water Small','','330ml.',[['Still','2.00'],['Sparkling','2.00']]],
      ['J20','2.95','275ml orange and passion fruit.'],
      ['Tonic Water','2.00','Mediterranean Tonic, Aromatic Tonic or Light Tonic.'],
      ['Bottled Water Large','',null,[['Still','3.95'],['Sparkling','3.95']]],
      ['Soda Water','2.00'],['Appletiser','2.95']]}
  ];
  function price(p, compact){
    if(!p) return '';
    var x = p.split('|');
    if (x.length === 2) {
      return '<span class="price"><span><small>Takeaway</small>£' + x[0] + '</span><span><small>Eat in</small>£' + x[1] + '</span></span>';
    }
    return '<span class="price"><span>£' + x[0] + '</span></span>';
  }
  var chips = document.getElementById('menu-chips');
  var html = '';
  MENU.forEach(function(s){
    chips.insertAdjacentHTML('beforeend','<a href="#sec-'+s.id+'">'+s.t+'</a>');
    html += '<section class="menu-sec" id="sec-'+s.id+'" aria-labelledby="h-'+s.id+'"><h2 id="h-'+s.id+'">'+s.t+'</h2>' + (s.n?'<p class="sec-note">'+s.n+'</p>':'') + '<div class="dishes">';
    s.i.forEach(function(it){
      var opts = '';
      if (it[3]) { opts = '<ul class="opts">' + it[3].map(function(o){return '<li><span>'+o[0]+'</span>'+price(o[1],true)+'</li>';}).join('') + '</ul>'; }
      html += '<article class="dish" data-search="'+(it[0]+' '+(it[2]||'')+' '+s.t).toLowerCase().replace(/"/g,'')+'"><div class="dish-head"><h3>'+it[0]+'</h3>'+price(it[1])+'</div>'+(it[2]?'<p>'+it[2]+'</p>':'')+opts+'</article>';
    });
    html += '</div></section>';
  });
  root.innerHTML = html + '<p class="no-results" id="no-results" hidden>No dishes match your search. Call us on ' + PHONE_HTML + ' and we will be happy to help.</p>';
  var q = document.getElementById('menu-search');
  q.addEventListener('input', function(){
    var v = q.value.trim().toLowerCase(), any = false;
    root.querySelectorAll('.menu-sec').forEach(function(sec){
      var shown = 0;
      sec.querySelectorAll('.dish').forEach(function(d){var m = !v || d.getAttribute('data-search').indexOf(v) > -1; d.hidden = !m; if (m) shown++;});
      sec.hidden = shown === 0; if (shown) any = true;
    });
    document.getElementById('no-results').hidden = any;
  });
})();
