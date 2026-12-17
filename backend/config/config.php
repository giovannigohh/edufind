<?php
function env_or(string $name, string $default): string
{
    $value = getenv($name);
    return ($value === false || $value === '') ? $default : $value;
}

define('DB_HOST', env_or('MYSQLHOST', '127.0.0.1'));
define('DB_PORT', (int) env_or('MYSQLPORT', '3306'));
define('DB_NAME', env_or('MYSQLDATABASE', 'edufind'));
define('DB_USER', env_or('MYSQLUSER', 'root'));
define('DB_PASS', env_or('MYSQLPASSWORD', ''));
