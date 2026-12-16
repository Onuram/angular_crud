<?php
require_once('My_Controller.php');

class ApiOpen extends MY_Controller
{

    public function getData()
    {
        $this->load->model("Data");
        $this->json(['pessoa' => $this->Data->getData()]);
    }
    public function login($email, $senha)
    {
        $this->load->model("Data");
        $this->load->helper("jwt_helper");
        $user = $this->Data->getClienteByEmail($email, $senha);
        if ($user) {
            $token = generate_jwt([
                'user_id' => $user[0]->id,
                'email' => $user[0]->email
            ]);
            $this->json(['pessoa' => $user, 'token' => $token]);
        } else
            $this->json(['pessoa' => []]);
    }

    public function cadastrar($nome, $email, $telefone, $senha)
    {
        $this->load->model("Data");
        if ($this->Data->existe(urldecode($email)) == []) {
            $this->Data->inserir(urldecode($nome), urldecode($email), urldecode($telefone), urldecode($senha));
            $this->json(['isValid' => true]);
        } elseif ($this->is_active(urldecode($email)) == 0) {
            $this->Data->reativar(urldecode($nome), urldecode($email), urldecode($telefone), urldecode($senha));
            $this->json(['isValid' => true]);
        } else
            $this->json(['isValid' => false]);
    }

    public function is_active($email)
    {
        $this->load->model("Data");
        if ($this->Data->recuperar($email) == [])
            return 0;
        else
            return 1;
    }

}