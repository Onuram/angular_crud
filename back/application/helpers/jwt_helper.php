<?php
defined('BASEPATH') OR exit('No direct script access allowed');

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function generate_jwt($payload) {
    $secret_key = 'teste_secret_key_12345123451234512345123451234512345';
    $issued_at = time();
    $expiration_time = $issued_at + (60 * 60 * 24); // Token valid for 24 hours

    $token_data = [
        'iat'  => $issued_at,
        'exp'  => $expiration_time,
        'data' => $payload
    ];

    return JWT::encode($token_data, $secret_key, 'HS256');
}

function validate_jwt($token) {
    $secret_key = 'teste_secret_key_12345123451234512345123451234512345';
    try {
        $decoded = JWT::decode($token, new Key($secret_key, 'HS256'));
        return (array) $decoded;
    } catch (Exception $e) {
        return false; // Token is invalid
    }
}