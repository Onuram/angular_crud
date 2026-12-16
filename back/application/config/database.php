<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/*
| -------------------------------------------------------------------
| DATABASE CONNECTIVITY SETTINGS
| -------------------------------------------------------------------
| This file will contain the settings needed to access your database.
|
| For complete instructions please consult the 'Database Connection'
| page of the User Guide.
|
| -------------------------------------------------------------------
| EXPLANATION OF VARIABLES
| -------------------------------------------------------------------
|
|\t['dsn']      The full DSN string describe the connection to the database.
|\t['hostname'] The hostname of your database server.
|\t['username'] The username used to connect to the database
|\t['password'] The password used to connect to the database
|\t['database'] The name of the database you want to connect to
|\t['dbdriver'] The database driver. e.g.: mysqli.
|\t['dbprefix'] You can add an optional prefix, which will be added
|\t['pconnect'] TRUE/FALSE - Whether to use a persistent connection
|\t['db_debug'] TRUE/FALSE - Whether database errors should be displayed.
|\t['cache_on'] Enables/disables query caching
|\t['cachedir'] The path to the cache folder
|\t['char_set'] The character set used in communicating with the database
|\t['dbcollat'] The database collation
|\t['swap_pre'] An optional table prefix
|\t['encrypt'] Whether to encrypt the connection
|\t['compress'] Whether to use client compression
|\t['stricton'] Whether to force strict mode
|\t['failover'] Array of alternate connections
|\t['save_queries'] Whether to save executed queries
*/
$active_group = 'default';
$query_builder = TRUE;

$db['default'] = array(
    'dsn' => '',
    'hostname' => 'mysql',
    'username' => 'root',
    'password' => 'root',
    'database' => 'crud_clientes',
    'dbdriver' => 'mysqli',
    'dbprefix' => '',
    'pconnect' => FALSE,
    'db_debug' => (ENVIRONMENT !== 'production'),
    'cache_on' => FALSE,
    'cachedir' => '',
    'char_set' => 'utf8',
    'dbcollat' => 'utf8_general_ci',
    'swap_pre' => '',
    'encrypt' => FALSE,
    'compress' => FALSE,
    'stricton' => FALSE,
    'failover' => array(),
    'save_queries' => TRUE
);
