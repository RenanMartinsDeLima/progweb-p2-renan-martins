import { useState } from 'react';

// A entidade "filha": a conta pertence a um cliente.
// O <select> é controlado como um input: value e onChange.
export default function FormIngresso({ clientes, onSalvar }) {
  const [clienteId, setClienteId] = useState('');
  const [assento, setAssento] = useState('');
  // const [saldo, setSaldo] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setSalvando(true);
    const deuCerto = await onSalvar({ clienteId, assento/*, saldo*/ });
    setSalvando(false);
    if (deuCerto) {
      setClienteId('');
      setAssento('');
      // setSaldo('');
    }
  }

  if (clientes.length === 0) {
    return <p className="text-muted mb-0">Cadastre um cliente antes de pegar um ingresso.</p>;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="ingresso-cliente" className="form-label">Cliente</label>
        <select
          id="ingresso-cliente"
          className="form-select"
          value={clienteId}
          onChange={(evento) => setClienteId(evento.target.value)}
        >
          <option value="">Selecione…</option>
          {clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="ingresso-assento" className="form-label">Assento</label>
        <input
          id="ingresso-assento"
          type='text'
          className="form-control"
          inputMode='numeric'
          value={assento}
          onChange={(evento) => setAssento(evento.target.value)}
        />
      </div>
      {/* <div className="mb-3">
        <label htmlFor="conta-saldo" className="form-label">Saldo inicial (R$)</label>
        <input
          id="conta-saldo"
          type="text"
          className="form-control"
          inputMode="decimal"
          value={saldo}
          onChange={(evento) => setSaldo(evento.target.value)}
        />
      </div> */}
      <button type="submit" className="btn btn-primary" disabled={salvando}>
        {salvando ? 'Salvando…' : 'Pegar ingresso'}
      </button>
    </form>
  );
}
