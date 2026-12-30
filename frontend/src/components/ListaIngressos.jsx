// import { formatarSaldo } from '../services/ingressoService.js';

// const TIPO = { corrente: 'Corrente', poupanca: 'Poupança' };

export default function ListaIngressos({ ingressos, clientes, onRemover }) {
  if (ingressos.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum ingresso ainda. Pegue o primeiro no formulário.
      </p>
    );
  }

  // A conta traz só o clienteId. O nome vem da lista de clientes.
  function nomeDoCliente(clienteId) {
    return clientes.find((c) => String(c.id) === String(clienteId))?.nome ?? `cliente #${clienteId}`;
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Ingressos cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Cliente</th>
            {/* <th scope="col">Tipo</th> */}
            <th scope="col" className="text-end">Assento</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {ingressos.map((ingresso) => (
            <tr key={ingresso.id}>
              <td>{ingresso.id}</td>
              <td>{nomeDoCliente(ingresso.clienteId)}</td>
              {/* <td>{TIPO[conta.tipo]}</td> */}
              <td className="text-end">{ingresso.assento}</td>
              <td className="text-end">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onRemover(ingresso)}
                >
                  Remover
                  <span className="visually-hidden"> ingresso {ingresso.id}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
