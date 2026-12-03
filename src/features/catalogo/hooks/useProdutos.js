import { useEffect, useState } from 'react'
import { listarProdutos } from '../services/produtosService'

export function useProdutos(categoriaId) {
  // Guardamos a resposta junto com o filtro que a gerou
  const [resultado, setResultado] = useState({
    filtro: null,
    produtos: [],
    erro: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    listarProdutos(categoriaId, controller.signal)
      .then(dados => {
        setResultado({ filtro: categoriaId, produtos: dados, erro: null })
      })
      .catch(e => {
        if (e.name === 'AbortError') return // cancelada de propósito
        setResultado({ filtro: categoriaId, produtos: [], erro: e.message })
      })

    return () => controller.abort() // cancela a requisição anterior
  }, [categoriaId])

  // Derivado: se a resposta guardada não é do filtro atual, ainda está
  // carregando
  const carregando = resultado.filtro !== categoriaId

  // Tira um produto da lista sem buscar tudo de novo (sem mutar o array)
  function removerDaLista(id) {
    setResultado(anterior => ({
      ...anterior,
      produtos: anterior.produtos.filter(p => p.id !== id),
    }))
  }

  return {
    produtos: resultado.produtos,
    erro: carregando ? null : resultado.erro,
    carregando,
    removerDaLista,
  }
}