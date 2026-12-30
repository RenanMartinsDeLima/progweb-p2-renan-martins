import { useEffect, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import EstadoLista from '../components/EstadoLista.jsx';
import FormIgresso from '../components/FormIngresso.jsx';
import ListaIngressos from '../components/ListaIngressos.jsx';
import { clienteService } from '../services/clienteService.js';
import { ingressoService } from '../services/ingressoService.js';

export default function PaginaIngressos() {
  const [ingressos, setIngressos] = useState([]);
  const [clientes, setClientes] = useState([]); // para o <select> e para o nome na tabela
  const [status, setStatus] = useState('carregando');
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null);

  // O mesmo desenho da página de clientes. A diferença: são duas listas,
  // pedidas ao mesmo tempo, e a tela só fica pronta quando as duas chegam.
  useEffect(() => {
    let ignorar = false;

    Promise.all([ingressoService.listar(), clienteService.listar()])
      .then(([listaDeIngressos, listaDeClientes]) => {
        if (ignorar) return;
        setIngressos(listaDeIngressos);
        setClientes(listaDeClientes);
        setStatus('pronto');
      })
      .catch((e) => {
        if (ignorar) return;
        setErro(e.message);
        setStatus('erro');
      });

    return () => {
      ignorar = true;
    };
  }, [tentativa]);

  function tentarDeNovo() {
    setStatus('carregando');
    setTentativa(tentativa + 1);
  }

  async function salvar(campos) {
    try {
      const nova = await ingressoService.criar(campos);
      setIngressos([...ingressos, nova]);
      setAviso({ tipo: 'sucesso', texto: `ingresso ${nova.id} reservado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  async function remover(ingresso) {
    if (!confirm(`Remover o ingresso ${ingresso.id}?`)) return;
    try {
      await ingressoService.remover(ingresso.id);
      setIngressos(ingressos.filter((c) => c.id !== ingresso.id));
      setAviso({ tipo: 'sucesso', texto: `ingresso ${ingresso.id} removido.` });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    }
  }

  return (
    <>
      <h1 className="visually-hidden">Ingressos</h1>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-form" className="h5 mb-0">Novo ingresso</h2>
            </div>
            <div className="card-body">
              {status === 'pronto' ? (
                <FormIgresso clientes={clientes} onSalvar={salvar} />
              ) : (
                <p className="text-muted mb-0">O formulário aparece quando a lista carregar.</p>
              )}
            </div>
          </div>
        </section>
        <section className="col-lg-8" aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" className="h5 mb-0">
                Ingressos{status === 'pronto' && ` (${ingressos.length})`}
              </h2>
            </div>
            <div className="card-body">
              {status === 'pronto' ? (
                <ListaIngressos ingressos={ingressos} clientes={clientes} onRemover={remover} />
              ) : (
                <EstadoLista status={status} erro={erro} onTentarDeNovo={tentarDeNovo} />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
