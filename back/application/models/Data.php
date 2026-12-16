<?php
class Data extends CI_Model
{
    public function getData()
    {
        return $this->db->order_by('id', 'DESC')
            ->get_where('clientes', array('is_active' => 1))->result();
    }

    public function getClienteById($id)
    {
        return $this->db->get_where('clientes', array('id' => $id, 'is_active' => 1))->result();
    }

    public function getClienteByEmail($email, $senha)
    {
        return $this->db->get_where('clientes', array('email' => $email, 'senha' => $senha, 'is_active' => 1))->result();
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
        return $this->db->get_where('clientes', array('email' => $email, 'is_active' => 1))->row();
    }

    public function existe($email){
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
        return $this->db->where('id', $id)
            ->update('clientes', array(
                'is_active' => 0
            ));
    }

    public function buscar_like($nome)
    {
        return $this->db->like('nome', $nome)
            ->order_by('id', 'DESC')->get_where('clientes', array('is_active' => 1))->result();
    }

    public function reativar($nome,$email,$telefone, $senha)
    {
        return $this->db->where('email', $email)
            ->update('clientes', array(
                'telefone' => $telefone,
                'nome' => $nome,
                'senha' => $senha,
                'is_active' => 1,
            ));
    }

}
