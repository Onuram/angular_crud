<?php
class Data extends CI_Model
{
    public function getData()
    {
        return $this->db->order_by('id', 'DESC')
            ->get('clientes')->result();
    }

    public function getClienteById($id)
    {
        return $this->db->get_where('clientes', array('id' => $id))->result();
    }

    public function getClienteByEmail($email, $senha)
    {
        return $this->db->get_where('clientes', array('email' => $email, 'senha' => $senha))->result();
    }

    public function inserir($nome, $email, $telefone, $senha)
    {
        return $this->db->insert('clientes', array(
            'email' => $email,
            'senha' => $senha,
            'telefone' => $telefone,
            'nome' => $nome
        ));
    }

    public function recuperar($email)
    {
        return $this->db->get_where('clientes', array('email' => $email))->row();
    }

    public function atualizar($id, $nome, $telefone, $senha)
    {
        return $this->db->where('id', $id)
            ->update('clientes', array(
                'telefone' => $telefone,
                'nome' => $nome,
                'senha' => $senha,
            ));
    }

    public function excluir($id)
    {
        $this->db->delete('clientes', array('id' => $id));
    }

    public function buscar_like($nome)
    {
        return $this->db->like('nome', $nome)
            ->order_by('id', 'DESC')->get('clientes')->result();
    }
}
