(function(){
  const STORAGE_KEY = 'shivas_orders_v1';
  function getOrders(){ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  function saveOrders(list){ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }
  window.addOrder = function(order){
    const list = getOrders();
    order.id = Date.now();
    order.createdAt = new Date().toISOString();
    list.unshift(order);
    saveOrders(list);
    return order.id;
  };
  window.getOrders = getOrders;
  window.clearOrders = function(){ localStorage.removeItem(STORAGE_KEY); };
  window.deleteOrder = function(id){
    const list = getOrders().filter(o => o.id !== id);
    saveOrders(list);
  };
  window.exportOrdersCSV = function(){
    const list = getOrders();
    if(!list.length) return null;
    const keys = Object.keys(list[0]);
    const csv = [
      keys.join(','),
      ...list.map(row => keys.map(k => `"${String(row[k]||'').replace(/"/g,'""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
    return URL.createObjectURL(blob);
  };
})();