fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'MT'
description 'QB-Core Radial Menu (qb-radialmenu port) with React NUI'
version '1.5.0'

ui_page 'html/dist/index.html'

shared_scripts {
    'config.lua',
    '@qb-core/shared/locale.lua',
    'locales/en.lua',
}

client_scripts {
    'client/main.lua',
    'client/clothing.lua',
    'client/trunk.lua',
    'client/stretcher.lua',
}

server_scripts {
    'server/trunk.lua',
    'server/stretcher.lua',
}

files {
    'html/dist/index.html',
    'html/dist/assets/*.js',
    'html/dist/assets/*.css',
    'html/dist/assets/*.woff2',
    'html/dist/assets/*.ttf',
    'html/dist/assets/*.eot',
    'html/dist/assets/*.svg',
    'html/dist/assets/*.woff',
}
