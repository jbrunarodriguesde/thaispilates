export function buildMessage({name,service,day,shift}) {
  const clean = value => String(value ?? '').replace(/[\r\n]/g,' ').trim();
  return `Olá! Conheci o espaço pelo site e gostaria de saber mais sobre os atendimentos.\n\nNome: ${clean(name)}\nServiço de interesse: ${clean(service)}\nPreferência de dia: ${clean(day) || 'A combinar'}\nPreferência de turno: ${clean(shift) || 'A combinar'}\n\nAguardo a confirmação de disponibilidade. Obrigado(a)!`;
}
export function whatsappUrl(phone,message) {
  if (!/^55\d{10,11}$/.test(phone)) throw new Error('Configure um telefone brasileiro válido com DDI e DDD.');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
