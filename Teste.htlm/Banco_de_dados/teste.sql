SELECT nome, salario, gratificacao,
       salario + gratificacao AS soma_com_erro,
       salario + COALESCE(gratificacao, 0) AS soma_correta
FROM servidores;