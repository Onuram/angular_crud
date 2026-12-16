<?php
require_once('My_Controller.php');
require_once(APPPATH . 'middleware/JwtMiddleware.php');
class Api extends MY_Controller
{
    protected $middleware;
    protected $decoded_token;

     public function __construct() {
        parent::__construct();
        $this->middleware = new JwtMiddleware();
        $this->decoded_token = $this->middleware->validate_request();
    } 

    public function getData()
    {
        $this->load->model("Data");
        $this->json(['pessoa' => $this->Data->getData()]);
    }

    public function listarBusca($nome){
        $this->load->model("Data");
        $this->json(['pessoa' => $this->Data->buscar_like($nome)]);
    }

    public function getCliente($id)
    {
        $this->load->model("Data");
        $this->json(['pessoa' => $this->Data->getClienteById($id)]);
    }

    public function editar($id, $nome, $telefone, $senha){
        $this->load->model("Data");
        $this->Data->atualizar($id,urldecode($nome), urldecode($telefone), urldecode($senha));
        $this->json(['success' => true]);
    }

    public function deletar($id){
        $this->load->model("Data");
        $this->Data->excluir($id);
        $this->json(['success' => true]);
    }
}

