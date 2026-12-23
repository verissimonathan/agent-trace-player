// Synthetic messages and state transitions for a fictional community observatory.
export const steps = [
  ['Visitante','Recepção','Quero observar Saturno no sábado.', 'user'],
  ['Recepção','Agenda','Consultar vagas no telescópio',null,'Agenda'],
  ['Agenda','Visitante','Há uma vaga às 21h. Quer reservar?', 'agent'],
  ['Visitante','Recepção','Antes, como chego ao observatório?', 'user'],
  ['Recepção','Transporte','Guardar a opção das 21h e consultar o mapa',null,'Transporte'],
  ['Transporte','Visitante','O ônibus circular sai da praça às 20h15.', 'agent'],
  ['Visitante','Recepção','Voltemos à vaga das 21h.', 'user'],
  ['Recepção','Agenda','Retomar a opção anterior sem confirmar',null,'Agenda'],
  ['Agenda','Visitante','Confirmar uma vaga para sábado às 21h?', 'agent'],
  ['Visitante','Agenda','Sim, confirme.', 'user'],
  ['Agenda','Calendário','Criar reserva OBS-42 uma vez'],
  ['Calendário','Agenda','Reserva OBS-42 confirmada'],
  ['Agenda','Visitante','Sua reserva é OBS-42. Boa observação!', 'agent']
].map(([from,to,text,role,affinity],i)=>({
  n:i+1, from, to, text, affinity, chat:role ? {role,text} : null
}))
