// =============================================================================
// POWER SHELL COMMAND CENTER - DATABASE
// Archivo: commands-data.js
// Descripción: Base de datos completa de comandos de PowerShell
// =============================================================================

window.powerShellCommands = [
  // =========================================
  // COMANDOS DE SISTEMA Y DESCUBRIMIENTO
  // =========================================
  {
    name: "Get-Help",
    alias: ["help", "man"],
    category: "Sistema",
    difficulty: "básico",
    description: "Muestra información de ayuda detallada sobre cmdlets, conceptos, funciones y scripts de PowerShell. Es el comando más importante para aprender.",
    syntax: "Get-Help [[-Name] <String>] [-Full] [-Examples] [-Parameter <String>] [-Online] [-ShowWindow] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del cmdlet, concepto o comando a consultar", required: false },
      { name: "-Full", description: "Muestra toda la información de ayuda completa", required: false },
      { name: "-Examples", description: "Muestra solo la sección de ejemplos", required: false },
      { name: "-Parameter", description: "Muestra ayuda solo para el parámetro especificado", required: false },
      { name: "-Online", description: "Abre la ayuda en Microsoft Docs en el navegador", required: false }
    ],
    examples: [
      {
        code: "Get-Help Get-Process",
        description: "Muestra ayuda básica sobre el cmdlet Get-Process"
      },
      {
        code: "help Get-Service -Examples",
        description: "Muestra solo los ejemplos de uso del servicio"
      },
      {
        code: "man about_functions -Full",
        description: "Muestra documentación completa sobre funciones en PowerShell"
      },
      {
        code: "Get-Help Get-Command -Parameter Name",
        description: "Consulta ayuda específica sobre el parámetro -Name"
      },
      {
        code: "help about_* | Select-Object Name",
        description: "Lista todos los temas conceptuales disponibles"
      }
    ],
    relatedCommands: ["Get-Command", "Update-Help", "Get-Member", "about_*"],
    tags: ["ayuda", "documentación", "aprender", "soporte", "información"]
  },
  {
    name: "Get-Command",
    alias: ["gcm"],
    category: "Sistema",
    difficulty: "básico",
    description: "Obtiene todos los cmdlets, funciones, aliases, filtros, scripts y aplicaciones disponibles en la sesión actual.",
    syntax: "Get-Command [[-Name] <String[]>] [-CommandType <CommandTypes>] [-Module <String[]>] [-Syntax] [-ShowCommandInfo] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del comando (acepta wildcards *)", required: false },
      { name: "-CommandType", description: "Filtra por tipo: Alias, Function, Cmdlet, Script, Application", required: false },
      { name: "-Module", description: "Muestra comandos de módulos específicos", required: false },
      { name: "-Syntax", description: "Muestra solo la sintaxis del comando", required: false }
    ],
    examples: [
      {
        code: "Get-Command",
        description: "Lista todos los comandos disponibles en el sistema"
      },
      {
        code: "gcm *process*",
        description: "Busca comandos que contengan la palabra 'process'"
      },
      {
        code: "Get-Command -CommandType Cmdlet | Select-Object -First 20",
        description: "Muestra los primeros 20 cmdlets disponibles"
      },
      {
        code: "gcm -Module Microsoft.PowerShell.Management",
        description: "Muestra comandos del módulo de gestión"
      },
      {
        code: "Get-Command -Syntax Get-ChildItem",
        description: "Muestra solo la sintaxis de Get-ChildItem"
      }
    ],
    relatedCommands: ["Get-Help", "Get-Member", "Get-Module", "Get-Alias"],
    tags: ["descubrir", "buscar", "comandos", "explorar", "módulos"]
  },
  {
    name: "Get-Member",
    alias: ["gm"],
    category: "Sistema",
    difficulty: "intermedio",
    description: "Muestra las propiedades y métodos de un objeto. Esencial para descubrir qué datos puedes extraer.",
    syntax: "Get-Member [-InputObject <PSObject>] [-MemberType <PSMemberTypes>] [-Name <String[]>] [-Static] [-Force] [<CommonParameters>]",
    parameters: [
      { name: "-InputObject", description: "Objeto a analizar", required: false },
      { name: "-MemberType", description: "Filtra por tipo: Property, Method, NoteProperty, etc.", required: false },
      { name: "-Name", description: "Nombre de la propiedad/método a buscar", required: false },
      { name: "-Static", description: "Muestra miembros estáticos", required: false }
    ],
    examples: [
      {
        code: "Get-Process | Get-Member",
        description: "Descubre todas las propiedades y métodos del objeto Process"
      },
      {
        code: "Get-Service | gm -MemberType Property",
        description: "Muestra solo las propiedades de los objetos de servicio"
      },
      {
        code: "(Get-Date).GetType() | Get-Member -Static",
        description: "Muestra miembros estáticos del tipo DateTime"
      },
      {
        code: "Get-ChildItem | Get-Member -Name *Time*",
        description: "Busca propiedades que contengan 'Time' (CreationTime, LastWriteTime)"
      }
    ],
    relatedCommands: ["Get-TypeData", "Select-Object", "Where-Object", "Sort-Object"],
    tags: ["objetos", "propiedades", "métodos", "introspección", "tipos"]
  },
  {
    name: "Get-Alias",
    alias: ["gal"],
    category: "Sistema",
    difficulty: "básico",
    description: "Obtiene los aliases para cmdlets y comandos. Los aliases son nombres cortos para comandos largos.",
    syntax: "Get-Alias [[-Name] <String[]>] [-Definition <String[]>] [-Exclude <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del alias a buscar", required: false },
      { name: "-Definition", description: "Muestra aliases que apuntan a un comando específico", required: false },
      { name: "-Exclude", description: "Excluye aliases específicos", required: false }
    ],
    examples: [
      {
        code: "Get-Alias",
        description: "Muestra todos los aliases disponibles"
      },
      {
        code: "gal -Name gci",
        description: "Muestra a qué comando apunta el alias gci"
      },
      {
        code: "Get-Alias -Definition Get-ChildItem",
        description: "Muestra todos los aliases que apuntan a Get-ChildItem"
      },
      {
        code: "Get-Alias | Where-Object {$_.Definition -like 'Set-*'} | Select-Object Name, Definition",
        description: "Muestra aliases de comandos Set-"
      },
      {
        code: "New-Alias -Name np -Value notepad.exe",
        description: "Crea un nuevo alias 'np' para abrir Notepad"
      }
    ],
    relatedCommands: ["New-Alias", "Set-Alias", "Export-Alias", "Import-Alias"],
    tags: ["alias", "atajos", "nombres-cortos", "productividad"]
  },
  {
    name: "Update-Help",
    alias: [],
    category: "Sistema",
    difficulty: "intermedio",
    description: "Descarga y actualiza los archivos de ayuda locales desde Internet. Requiere conexión y permisos de administrador.",
    syntax: "Update-Help [[-Module] <String[]>] [-Force] [-Verbose] [-UICulture <CultureInfo[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Module", description: "Actualiza ayuda solo de módulos específicos", required: false },
      { name: "-Force", description: "Re-descarga la ayuda incluso si está actualizada", required: false },
      { name: "-Verbose", description: "Muestra información detallada del proceso", required: false },
      { name: "-UICulture", description: "Especifica el idioma de la ayuda", required: false }
    ],
    examples: [
      {
        code: "Update-Help -Verbose",
        description: "Actualiza toda la ayuda mostrando el progreso detallado (requiere Admin)"
      },
      {
        code: "Update-Help -Module Microsoft.PowerShell.Management -Force",
        description: "Actualiza ayuda solo del módulo de gestión"
      },
      {
        code: "Update-Help -UICulture en-US -Verbose",
        description: "Actualiza ayuda en inglés específicamente"
      },
      {
        code: "Get-Module -ListAvailable | Update-Help -ErrorAction SilentlyContinue",
        description: "Intenta actualizar ayuda de todos los módulos ignorando errores"
      }
    ],
    relatedCommands: ["Get-Help", "Save-Help", "Get-Module"],
    tags: ["ayuda", "actualizar", "documentación", "mantenimiento", "administrador"]
  },
  {
    name: "Get-Module",
    alias: [],
    category: "Sistema",
    difficulty: "intermedio",
    description: "Obtiene los módulos que se han importado o que están disponibles para importar.",
    syntax: "Get-Module [[-Name] <String[]>] [-ListAvailable] [-All] [-Refresh] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del módulo (acepta wildcards)", required: false },
      { name: "-ListAvailable", description: "Muestra todos los módulos disponibles, no solo los importados", required: false },
      { name: "-All", description: "Muestra todos los módulos incluyendo los anidados", required: false },
      { name: "-Refresh", description: "Refresca la caché de módulos", required: false }
    ],
    examples: [
      {
        code: "Get-Module",
        description: "Muestra módulos actualmente cargados en la sesión"
      },
      {
        code: "Get-Module -ListAvailable",
        description: "Muestra todos los módulos disponibles en el sistema"
      },
      {
        code: "Get-Module -Name *Net* -ListAvailable",
        description: "Busca módulos disponibles que contengan 'Net'"
      },
      {
        code: "Get-Module | Where-Object {$_.ModuleType -eq 'Script'}",
        description: "Muestra solo módulos de tipo Script"
      },
      {
        code: "Get-InstalledModule | Select-Object Name, Version, Repository",
        description: "Muestra módulos instalados desde repositorios"
      }
    ],
    relatedCommands: ["Import-Module", "Export-ModuleMember", "New-Module", "Remove-Module"],
    tags: ["módulos", "importar", "gestión", "repositorios", "cmdlets"]
  },
  {
    name: "Import-Module",
    alias: ["ipmo"],
    category: "Sistema",
    difficulty: "intermedio",
    description: "Agrega módulos a la sesión actual. Los módulos son paquetes que contienen cmdlets, funciones y recursos.",
    syntax: "Import-Module [-Name] <String[]> [-Force] [-Global] [-Prefix <String>] [-DisableNameChecking] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre o ruta del módulo a importar", required: true },
      { name: "-Force", description: "Re-importa el módulo incluso si ya está cargado", required: false },
      { name: "-Global", description: "Importa el módulo globalmente para todas las sesiones", required: false },
      { name: "-Prefix", description: "Prefijo para los nombres de comandos importados", required: false }
    ],
    examples: [
      {
        code: "Import-Module ActiveDirectory",
        description: "Importa el módulo de Active Directory"
      },
      {
        code: "Import-Module C:\\Modules\\MiModulo.psm1 -Force",
        description: "Importa un módulo personalizado forzando la recarga"
      },
      {
        code: "Import-Module Az -Prefix AZ",
        description: "Importa módulo Azure con prefijo para evitar conflictos"
      },
      {
        code: "Get-Module -ListAvailable | Import-Module",
        description: "Importa todos los módulos disponibles (no recomendado)"
      }
    ],
    relatedCommands: ["Get-Module", "Remove-Module", "New-Module", "Install-Module"],
    tags: ["módulos", "importar", "cmdlets", "funciones", "reutilizable"]
  },
  {
    name: "Get-History",
    alias: ["ghy"],
    category: "Sistema",
    difficulty: "básico",
    description: "Obtiene el historial de comandos ejecutados en la sesión actual.",
    syntax: "Get-History [[-Id] <Int64[]>] [-Count <Int32>] [<CommonParameters>]",
    parameters: [
      { name: "-Id", description: "ID específico del comando", required: false },
      { name: "-Count", description: "Número de comandos a mostrar", required: false }
    ],
    examples: [
      {
        code: "Get-History",
        description: "Muestra el historial completo de la sesión"
      },
      {
        code: "Get-History -Count 10",
        description: "Muestra los últimos 10 comandos"
      },
      {
        code: "Get-History | Export-Csv comandos.csv",
        description: "Exporta el historial a un archivo CSV"
      },
      {
        code: "Invoke-History -Id 5",
        description: "Ejecuta el comando con ID 5 del historial"
      },
      {
        code: "Get-History | Select-Object -ExpandProperty CommandLine",
        description: "Muestra solo el texto de los comandos ejecutados"
      }
    ],
    relatedCommands: ["Invoke-History", "Add-History", "Clear-History"],
    tags: ["historial", "sesión", "comandos", "repetir", "audit"]
  },
  {
    name: "Get-Verb",
    alias: [],
    category: "Sistema",
    difficulty: "básico",
    description: "Obtiene los verbos aprobados de PowerShell. Los verbos están estandarizados para nombrar comandos consistentemente.",
    syntax: "Get-Verb [[-Verb] <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Verb", description: "Filtra por verbos específicos", required: false }
    ],
    examples: [
      {
        code: "Get-Verb",
        description: "Muestra todos los verbos aprobados con sus grupos"
      },
      {
        code: "Get-Verb Get,Set,Remove",
        description: "Muestra información sobre verbos Get, Set y Remove"
      },
      {
        code: "Get-Command | Group-Object Verb | Sort-Object Count -Descending",
        description: "Muestra estadísticas de uso de verbos en comandos"
      },
      {
        code: "Get-Verb | Where-Object {$_.Group -eq 'Data'}",
        description: "Muestra verbos del grupo de datos"
      }
    ],
    relatedCommands: ["Get-Command", "Get-Noun"],
    tags: ["verbos", "estándar", "nomenclatura", "convenciones", "mejores-prácticas"]
  },
  {
    name: "Get-Culture",
    alias: [],
    category: "Sistema",
    difficulty: "básico",
    description: "Obtiene la configuración regional actual del sistema operativo.",
    syntax: "Get-Culture [-Name <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre de cultura específico", required: false }
    ],
    examples: [
      {
        code: "Get-Culture",
        description: "Muestra la configuración regional actual (ej: es-ES, en-US)"
      },
      {
        code: "Get-Culture | Select-Object Name, DisplayName, DateTimeFormat",
        description: "Muestra detalles del formato de fecha y hora"
      },
      {
        code: "Get-Culture -Name es-ES, en-US",
        description: "Muestra información de múltiples culturas"
      },
      {
        code: "[System.Globalization.CultureInfo]::GetCultures('AllCultures')",
        description: "Muestra todas las culturas disponibles en el sistema"
      }
    ],
    relatedCommands: ["Set-Culture", "Get-UICulture", "Get-WinSystemLocale"],
    tags: ["regional", "idioma", "formato", "cultura", "localización"]
  },
  {
    name: "Get-Host",
    alias: [],
    category: "Sistema",
    difficulty: "intermedio",
    description: "Obtiene información sobre el host de PowerShell (consola, ISE, VS Code, etc.).",
    syntax: "Get-Host [<CommonParameters>]",
    parameters: [],
    examples: [
      {
        code: "Get-Host",
        description: "Muestra nombre, versión e información del host"
      },
      {
        code: "$host.UI.RawUI",
        description: "Muestra propiedades de la interfaz de usuario"
      },
      {
        code: "$host.Version",
        description: "Muestra solo la versión de PowerShell"
      },
      {
        code: "$host.PrivateData",
        description: "Muestra colores y configuración visual del host"
      }
    ],
    relatedCommands: ["$PSVersionTable", "Get-Process", "Get-Culture"],
    tags: ["host", "versión", "consola", "ise", "vscode", "información"]
  },

  // =========================================
  // COMANDOS DE ARCHIVOS Y DIRECTORIOS
  // =========================================
  {
    name: "Get-ChildItem",
    alias: ["gci", "dir", "ls"],
    category: "Archivos",
    difficulty: "básico",
    description: "Obtiene los elementos (archivos y directorios) de una ubicación especificada. Es el equivalente a 'dir' en CMD o 'ls' en Linux.",
    syntax: "Get-ChildItem [[-Path] <String[]>] [[-Filter] <String>] [-Include <String[]>] [-Exclude <String[]>] [-Recurse] [-Depth <UInt32>] [-File] [-Directory] [-Hidden] [-ReadOnly] [-System] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del directorio a listar", required: false },
      { name: "-Filter", description: "Filtra elementos usando el modelo de Windows (ej: *.txt)", required: false },
      { name: "-Include", description: "Incluye elementos específicos (usa wildcards)", required: false },
      { name: "-Exclude", description: "Excluye elementos específicos", required: false },
      { name: "-Recurse", description: "Lista recursivamente en subdirectorios", required: false },
      { name: "-Depth", description: "Especifica nivel máximo de recursión", required: false },
      { name: "-File", description: "Muestra solo archivos", required: false },
      { name: "-Directory", description: "Muestra solo directorios", required: false },
      { name: "-Hidden", description: "Incluye archivos y directorios ocultos", required: false }
    ],
    examples: [
      {
        code: "Get-ChildItem",
        description: "Muestra contenido del directorio actual"
      },
      {
        code: "ls C:\\Windows\\System32",
        description: "Lista contenido de System32 usando alias ls"
      },
      {
        code: "dir -File | Where-Object {$_.Length -gt 10MB}",
        description: "Muestra archivos mayores a 10MB"
      },
      {
        code: "gci D:\\Proyectos -Recurse -Filter *.ps1",
        description: "Busca todos los scripts PowerShell recursivamente"
      },
      {
        code: "Get-ChildItem -Path C:\\ -Include *.log,*.tmp -Recurse -ErrorAction SilentlyContinue",
        description: "Busca archivos .log y .tmp en todo C: ignorando errores"
      },
      {
        code: "Get-ChildItem | Sort-Object Length -Descending | Select-Object -First 5",
        description: "Muestra los 5 archivos más grandes"
      },
      {
        code: "Get-ChildItem -Hidden",
        description: "Muestra solo archivos y carpetas ocultos"
      }
    ],
    relatedCommands: ["Set-Location", "New-Item", "Remove-Item", "Get-Item", "Copy-Item", "Move-Item"],
    tags: ["archivos", "directorios", "listar", "explorar", "wildcards", "recursivo"]
  },
  {
    name: "Set-Location",
    alias: ["cd", "sl"],
    category: "Archivos",
    difficulty: "básico",
    description: "Cambia el directorio actual de trabajo a otra ubicación especificada.",
    syntax: "Set-Location [[-Path] <String>] [-PassThru] [-UseTransaction] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta de destino (puede ser relativa o absoluta)", required: false },
      { name: "-PassThru", description: "Retorna el nuevo directorio como objeto", required: false },
      { name: "-UseTransaction", description: "Incluye el comando en una transacción activa", required: false }
    ],
    examples: [
      {
        code: "Set-Location C:\\Windows\\System32",
        description: "Cambia al directorio System32"
      },
      {
        code: "cd ..",
        description: "Sube un nivel en la jerarquía de directorios"
      },
      {
        code: "cd $env:USERPROFILE\\Documents",
        description: "Cambia al directorio de documentos del usuario"
      },
      {
        code: "cd D:\\",
        description: "Cambia a la unidad D:"
      },
      {
        code: "Set-Location -Path 'C:\\Program Files' -PassThru",
        description: "Cambia de directorio y muestra la nueva ubicación"
      },
      {
        code: "cd ~",
        description: "Cambia al directorio de inicio del usuario (alias de $HOME)"
      }
    ],
    relatedCommands: ["Get-Location", "Push-Location", "Pop-Location", "Resolve-Path"],
    tags: ["navegación", "directorios", "rutas", "cambiar", "cd"]
  },
  {
    name: "Get-Location",
    alias: ["gl", "pwd"],
    category: "Archivos",
    difficulty: "básico",
    description: "Muestra el directorio de trabajo actual.",
    syntax: "Get-Location [-PSDrive <String[]>] [-PSProvider <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-PSDrive", description: "Muestra ubicación de unidades específicas", required: false },
      { name: "-PSProvider", description: "Filtra por proveedor (FileSystem, Registry, etc.)", required: false }
    ],
    examples: [
      {
        code: "Get-Location",
        description: "Muestra el directorio actual (ej: C:\\Users\\Usuario)"
      },
      {
        code: "pwd",
        description: "Alias Unix-like para mostrar directorio actual"
      },
      {
        code: "Get-Location | Select-Object Path",
        description: "Muestra solo la ruta como cadena"
      },
      {
        code: "$PWD.Path",
        description: "Uso de variable automática para obtener ruta actual"
      }
    ],
    relatedCommands: ["Set-Location", "Push-Location", "Pop-Location"],
    tags: ["directorio", "actual", "ruta", "ubicación", "pwd"]
  },
  {
    name: "New-Item",
    alias: ["ni"],
    category: "Archivos",
    difficulty: "básico",
    description: "Crea nuevos archivos, directorios, claves de registro o elementos de datos.",
    syntax: "New-Item [-Path] <String[]> [-ItemType <String>] [-Value <Object>] [-Force] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta donde crear el nuevo elemento", required: true },
      { name: "-ItemType", description: "Tipo: File, Directory, SymbolicLink, Junction", required: false },
      { name: "-Value", description: "Contenido inicial para archivos", required: false },
      { name: "-Force", description: "Sobreescribe si ya existe", required: false },
      { name: "-Name", description: "Nombre del nuevo elemento", required: false }
    ],
    examples: [
      {
        code: "New-Item -Path C:\\Proyectos -ItemType Directory",
        description: "Crea un nuevo directorio"
      },
      {
        code: "ni archivo.txt -ItemType File -Value 'Contenido inicial'",
        description: "Crea archivo con contenido usando alias ni"
      },
      {
        code: "New-Item -ItemType SymbolicLink -Path C:\\link -Value D:\\Datos",
        description: "Crea un enlace simbólico (requiere privilegios)"
      },
      {
        code: "1..10 | ForEach-Object { New-Item -Name \"archivo$_.txt\" -ItemType File }",
        description: "Crea 10 archivos numerados en el directorio actual"
      },
      {
        code: "New-Item -Path HKCU:\\Software\\MiApp -ItemType Key -Force",
        description: "Crea una nueva clave en el registro de Windows"
      }
    ],
    relatedCommands: ["Remove-Item", "Copy-Item", "Move-Item", "Set-Content", "Add-Content"],
    tags: ["crear", "archivo", "directorio", "registro", "enlace", "mkdir", "touch"]
  },
  {
    name: "Remove-Item",
    alias: ["ri", "del", "erase", "rm", "rmdir", "rd"],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Elimina archivos, directorios, claves de registro y otros elementos. Use con precaución.",
    syntax: "Remove-Item [-Path] <String[]> [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-Recurse] [-Force] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento a eliminar", required: true },
      { name: "-Recurse", description: "Elimina recursivamente subdirectorios y archivos", required: false },
      { name: "-Force", description: "Elimina incluso archivos protegidos u ocultos", required: false },
      { name: "-WhatIf", description: "Simula la operación sin eliminar nada", required: false },
      { name: "-Confirm", description: "Pide confirmación antes de cada eliminación", required: false },
      { name: "-Include", description: "Elimina solo archivos que coincidan con el patrón", required: false },
      { name: "-Exclude", description: "Excluye archivos del patrón", required: false }
    ],
    examples: [
      {
        code: "Remove-Item archivo.txt",
        description: "Elimina un archivo (pide confirmación si está protegido)"
      },
      {
        code: "del *.tmp -WhatIf",
        description: "Simula eliminar archivos .tmp sin ejecutar la acción"
      },
      {
        code: "rm C:\\Temp\\* -Recurse -Force",
        description: "Elimina todo el contenido de Temp incluso archivos protegidos"
      },
      {
        code: "Get-ChildItem -Path C:\\Logs -Include *.log -Recurse | Remove-Item",
        description: "Elimina todos los archivos .log recursivamente mediante pipeline"
      },
      {
        code: "Remove-Item -Path 'C:\\Backups' -Recurse -WhatIf",
        description: "Simula eliminar el directorio Backups (¡práctica segura!)"
      },
      {
        code: "Remove-Item -Path 'C:\\Archivos\\*.tmp' -Exclude *importante*",
        description: "Elimina .tmp excepto los que contienen 'importante'"
      }
    ],
    relatedCommands: ["New-Item", "Move-Item", "Rename-Item", "Get-Item", "Clear-Item"],
    tags: ["eliminar", "borrar", "rm", "recursivo", "peligroso", "limpiar"]
  },
  {
    name: "Copy-Item",
    alias: ["cpi", "copy", "cp"],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Copia archivos y directorios de una ubicación a otra. Puede copiar recursivamente y mantener atributos.",
    syntax: "Copy-Item [-Path] <String[]> [[-Destination] <String>] [-Container] [-Force] [-Recurse] [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta de origen", required: true },
      { name: "-Destination", description: "Ruta de destino", required: false },
      { name: "-Recurse", description: "Copia subdirectorios y archivos recursivamente", required: false },
      { name: "-Force", description: "Sobreescribe archivos existentes", required: false },
      { name: "-PassThru", description: "Retorna los objetos copiados", required: false },
      { name: "-Container", description: "Mantiene la estructura de contenedor", required: false },
      { name: "-WhatIf", description: "Simula la copia sin ejecutar", required: false }
    ],
    examples: [
      {
        code: "Copy-Item archivo.txt C:\\Destino\\",
        description: "Copia archivo.txt al directorio Destino"
      },
      {
        code: "cpi C:\\Proyectos\\* D:\\Backup\\ -Recurse",
        description: "Copia todo el directorio de proyectos recursivamente"
      },
      {
        code: "Copy-Item -Path 'C:\\Datos\\*.csv' -Destination 'D:\\Export' -Force",
        description: "Copia todos los CSV a Export sobreescribiendo existentes"
      },
      {
        code: "Get-ChildItem -File | Copy-Item -Destination C:\\Backup\\",
        description: "Copia todos los archivos del directorio actual mediante pipeline"
      },
      {
        code: "Copy-Item -Path 'C:\\Config' -Destination 'D:\\' -Recurse -Container",
        description: "Copia el directorio Config con toda su estructura"
      },
      {
        code: "Copy-Item .\\archivo.txt .\\copia.txt",
        description: "Copia y renombra el archivo en el mismo directorio"
      }
    ],
    relatedCommands: ["Move-Item", "Remove-Item", "New-Item", "Get-ChildItem", "xcopy", "robocopy"],
    tags: ["copiar", "backup", "mover", "archivos", "recursivo", "xcopy"]
  },
  {
    name: "Move-Item",
    alias: ["mi", "move", "mv"],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Mueve archivos o directorios de una ubicación a otra. También puede renombrar elementos.",
    syntax: "Move-Item [-Path] <String[]> [[-Destination] <String>] [-Force] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento a mover", required: true },
      { name: "-Destination", description: "Ruta de destino", required: false },
      { name: "-Force", description: "Mueve incluso si el destino existe", required: false },
      { name: "-PassThru", description: "Retorna el elemento movido", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-Confirm", description: "Pide confirmación", required: false }
    ],
    examples: [
      {
        code: "Move-Item archivo.txt C:\\Destino\\",
        description: "Mueve archivo.txt al directorio Destino"
      },
      {
        code: "mv *.log C:\\Logs\\",
        description: "Mueve todos los archivos .log al directorio Logs"
      },
      {
        code: "Move-Item -Path C:\\Temp\\datos.csv -Destination D:\\Archivos\\2025.csv",
        description: "Mueve y renombra archivo simultáneamente"
      },
      {
        code: "Get-ChildItem -Path C:\\Descargas\\*.tmp | Move-Item -Destination C:\\Temp\\",
        description: "Mueve archivos temporales usando pipeline"
      },
      {
        code: "mi 'C:\\Proyectos\\Viejo' -Destination 'D:\\Backup' -WhatIf",
        description: "Simula mover el directorio (práctica segura)"
      }
    ],
    relatedCommands: ["Rename-Item", "Copy-Item", "Remove-Item"],
    tags: ["mover", "renombrar", "reorganizar", "archivos", "directorios"]
  },
  {
    name: "Rename-Item",
    alias: ["rni", "ren", "mv"],
    category: "Archivos",
    difficulty: "básico",
    description: "Cambia el nombre de un elemento en el almacén de datos (archivos, directorios, claves de registro).",
    syntax: "Rename-Item [-Path] <String> [-NewName] <String> [-Force] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento a renombrar", required: true },
      { name: "-NewName", description: "Nuevo nombre (solo nombre, no ruta completa)", required: true },
      { name: "-Force", description: "Forza el renombrado incluso si el elemento está bloqueado", required: false },
      { name: "-PassThru", description: "Retorna el elemento renombrado", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false }
    ],
    examples: [
      {
        code: "Rename-Item archivo.txt nuevo_nombre.txt",
        description: "Renombra archivo.txt a nuevo_nombre.txt"
      },
      {
        code: "ren documento.pdf reporte_final.pdf",
        description: "Renombra usando alias ren"
      },
      {
        code: "Get-ChildItem *.txt | Rename-Item -NewName {$_.Name -replace '.txt','_backup.txt'}",
        description: "Agrega '_backup' a todos los archivos .txt"
      },
      {
        code: "Rename-Item -Path 'C:\\Logs\\app.log' -NewName 'app_$(Get-Date -Format yyyyMMdd).log'",
        description: "Renombra archivo agregando fecha actual"
      },
      {
        code: "Get-ChildItem | Where-Object {$_.Name -like '*temp*'} | Rename-Item -NewName {$_.Name -replace 'temp','final'} -WhatIf",
        description: "Simula renombrar archivos que contienen 'temp'"
      }
    ],
    relatedCommands: ["Move-Item", "Copy-Item", "New-Item"],
    tags: ["renombrar", "rename", "cambiar-nombre", "organizar", "archivos"]
  },
  {
    name: "Get-Item",
    alias: [],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Obtiene el elemento en la ubicación especificada sin listar su contenido. Útil para obtener metadatos.",
    syntax: "Get-Item [-Path] <String[]> [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-Force] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento", required: true },
      { name: "-Filter", description: "Filtra elementos", required: false },
      { name: "-Force", description: "Incluye elementos ocultos", required: false },
      { name: "-Include", description: "Incluye elementos específicos", required: false },
      { name: "-Exclude", description: "Excluye elementos específicos", required: false }
    ],
    examples: [
      {
        code: "Get-Item C:\\Windows\\System32\\notepad.exe",
        description: "Muestra información detallada del archivo notepad.exe"
      },
      {
        code: "Get-Item . | Get-Member",
        description: "Descubre propiedades del objeto directorio actual"
      },
      {
        code: "Get-Item C:\\Datos\\*.log | Select-Object Name, LastWriteTime, Length",
        description: "Muestra metadatos de archivos .log"
      },
      {
        code: "(Get-Item .).FullName",
        description: "Obtiene ruta completa del directorio actual"
      },
      {
        code: "Get-Item HKLM:\\SOFTWARE\\Microsoft",
        description: "Muestra información de una clave de registro"
      }
    ],
    relatedCommands: ["Get-ChildItem", "Set-Item", "Remove-Item", "Test-Path"],
    tags: ["metadatos", "archivo", "información", "detalles", "propiedades"]
  },
  {
    name: "Set-Item",
    alias: [],
    category: "Archivos",
    difficulty: "avanzado",
    description: "Cambia el valor de un elemento (archivo, clave de registro, variable) en la ubicación especificada.",
    syntax: "Set-Item [-Path] <String[]> [-Value] <Object> [-Force] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento", required: true },
      { name: "-Value", description: "Nuevo valor a establecer", required: true },
      { name: "-Force", description: "Forza la operación", required: false },
      { name: "-PassThru", description: "Retorna el elemento modificado", required: false }
    ],
    examples: [
      {
        code: "Set-Item -Path env:MiVariable -Value 'C:\\Ruta'",
        description: "Establece una variable de entorno"
      },
      {
        code: "Set-Item -Path variable:maximo -Value 100",
        description: "Cambia el valor de una variable"
      },
      {
        code: "Set-Item -Path alias:np -Value notepad.exe",
        description: "Redefine el alias 'np' para abrir Notepad"
      },
      {
        code: "echo 'nuevo contenido' | Set-Item -Path C:\\archivo.txt",
        description: "Cambia contenido de archivo mediante pipeline"
      }
    ],
    relatedCommands: ["Get-Item", "New-Item", "Remove-Item", "Clear-Item"],
    tags: ["cambiar-valor", "variable", "registro", "alias", "modificar"]
  },
  {
    name: "Clear-Item",
    alias: ["cli"],
    category: "Archivos",
    difficulty: "avanzado",
    description: "Elimina el contenido de un elemento sin eliminar el elemento en sí (archivo, clave de registro).",
    syntax: "Clear-Item [-Path] <String[]> [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-Force] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta del elemento a limpiar", required: true },
      { name: "-Force", description: "Forza la operación", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false }
    ],
    examples: [
      {
        code: "Clear-Item C:\\Logs\\app.log",
        description: "Vacia el contenido del archivo log pero no lo elimina"
      },
      {
        code: "Clear-Item variable:miVariable",
        description: "Limpia el valor de una variable"
      },
      {
        code: "Clear-Item alias:miAlias",
        description: "Elimina el alias pero no lo borra de la sesión"
      },
      {
        code: "Get-Content C:\\archivo.txt | Clear-Item -Path C:\\archivo.txt",
        description: "Limpia archivo manteniendo sus atributos"
      }
    ],
    relatedCommands: ["Remove-Item", "Set-Item", "Clear-Content", "Clear-Host"],
    tags: ["limpiar", "vaciar", "contenido", "archivo", "registro"]
  },
  {
    name: "Clear-Content",
    alias: ["clc"],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Elimina el contenido de un archivo manteniendo el archivo y sus atributos (diferente de Remove-Item).",
    syntax: "Clear-Content [-Path] <String[]> [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-Force] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta de los archivos a limpiar", required: true },
      { name: "-Filter", description: "Filtra archivos", required: false },
      { name: "-Force", description: "Incluye archivos ocultos", required: false }
    ],
    examples: [
      {
        code: "Clear-Content C:\\Logs\\*.log",
        description: "Limpia todos los archivos .log manteniendo los archivos"
      },
      {
        code: "clc archivo.txt -WhatIf",
        description: "Simula limpiar el archivo"
      },
      {
        code: "Get-ChildItem -Path C:\\Temp -Include *.tmp -Recurse | Clear-Content",
        description: "Limpia todos los archivos temporales recursivamente"
      }
    ],
    relatedCommands: ["Clear-Item", "Remove-Item", "Set-Content", "Out-Null"],
    tags: ["limpiar-archivo", "vaciar", "mantener-archivo", "logrotate"]
  },
  {
    name: "Test-Path",
    alias: [],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Comprueba si la ruta especificada existe. Retorna $true o $false. Esencial para validaciones.",
    syntax: "Test-Path [-Path] <String[]> [-Filter <String>] [-Include <String[]>] [-Exclude <String[]>] [-PathType <TestPathType>] [-IsValid] [-OlderThan <DateTime>] [-NewerThan <DateTime>] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta a validar", required: true },
      { name: "-PathType", description: "Valida tipo: Container, Leaf, Any", required: false },
      { name: "-IsValid", description: "Verifica sintaxis de ruta sin comprobar existencia", required: false },
      { name: "-OlderThan", description: "Verifica si es más antiguo que la fecha", required: false },
      { name: "-NewerThan", description: "Verifica si es más nuevo que la fecha", required: false },
      { name: "-Filter", description: "Filtra archivos", required: false }
    ],
    examples: [
      {
        code: "Test-Path C:\\Windows\\System32\\notepad.exe",
        description: "Verifica si Notepad existe"
      },
      {
        code: "if (Test-Path C:\\Config\\settings.xml) { Write-Host 'Existe' }",
        description: "Uso condicional para verificar archivo"
      },
      {
        code: "Test-Path C:\\Datos -PathType Container",
        description: "Verifica si la ruta es un directorio (no un archivo)"
      },
      {
        code: "Test-Path 'D:\\Archivo con espacios.docx'",
        description: "Valida ruta que contiene espacios"
      },
      {
        code: "Test-Path C:\\Logs\\*.log -NewerThan (Get-Date).AddDays(-1)",
        description: "Verifica si hay archivos .log modificados en las últimas 24h"
      },
      {
        code: "Test-Path 'C:\\Ruta\\In\\existente' -IsValid",
        description: "Verifica sintaxis de ruta sin importar si existe"
      }
    ],
    relatedCommands: ["Get-Item", "Get-ChildItem", "Resolve-Path", "Join-Path"],
    tags: ["validar", "existe", "ruta", "archivo", "directorio", "condicional"]
  },
  {
    name: "Resolve-Path",
    alias: ["rvpa"],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Resuelve wildcards en una ruta y muestra las rutas existentes que coinciden.",
    syntax: "Resolve-Path [-Path] <String[]> [-Relative] [-Credential <PSCredential>] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta con wildcards a resolver", required: true },
      { name: "-Relative", description: "Muestra rutas relativas en lugar de absolutas", required: false },
      { name: "-Credential", description: "Credenciales para acceso a red", required: false }
    ],
    examples: [
      {
        code: "Resolve-Path C:\\Windows\\System32\\*.exe",
        description: "Muestra todas las rutas de ejecutables en System32"
      },
      {
        code: "rvpa ..\\..\\*.ps1 -Relative",
        description: "Muestra rutas relativas de scripts PowerShell"
      },
      {
        code: "Resolve-Path '~\\Documents\\*.docx' | Select-Object -ExpandProperty Path",
        description: "Expande rutas de documentos de Word a cadena"
      },
      {
        code: "Test-Path (Resolve-Path 'C:\\Ruta\\con\\*\\wildcards\\archivo.txt')",
        description: "Combina Resolve-Path con Test-Path para validar"
      }
    ],
    relatedCommands: ["Get-ChildItem", "Test-Path", "Join-Path", "Split-Path"],
    tags: ["wildcards", "resolver", "ruta", "expansión", "glob"]
  },
  {
    name: "Join-Path",
    alias: [],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Combina rutas en una sola ruta. Maneja correctamente los separadores.",
    syntax: "Join-Path [-Path] <String[]> [-ChildPath] <String> [-Resolve] [-Credential <PSCredential>] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta principal", required: true },
      { name: "-ChildPath", description: "Ruta secundaria a agregar", required: true },
      { name: "-Resolve", description: "Resuelve wildcards en la ruta resultante", required: false },
      { name: "-Credential", description: "Credenciales de red", required: false }
    ],
    examples: [
      {
        code: "Join-Path -Path 'C:\\Datos' -ChildPath 'archivo.txt'",
        description: "Combina rutas: C:\\Datos\\archivo.txt"
      },
      {
        code: "Join-Path $env:USERPROFILE 'Documents\\Proyecto'",
        description: "Une ruta de perfil con subdirectorio"
      },
      {
        code: "'C:\\', 'Datos', 'archivo.txt' | Join-Path",
        description: "Une múltiples componentes de ruta mediante pipeline"
      },
      {
        code: "Resolve-Path (Join-Path ~ 'Downloads\\*.pdf')",
        description: "Combina Join-Path con Resolve-Path para buscar PDFs"
      }
    ],
    relatedCommands: ["Split-Path", "Resolve-Path", "Test-Path", "Get-ChildItem"],
    tags: ["rutas", "unir", "path", "separadores", "cross-platform"]
  },
  {
    name: "Split-Path",
    alias: [],
    category: "Archivos",
    difficulty: "intermedio",
    description: "Divide una ruta y devuelve solo una parte: directorio, nombre de archivo, extensión, etc.",
    syntax: "Split-Path [-Path] <String[]> [-Parent] [-Leaf] [-LeafBase] [-Extension] [-IsAbsolute] [-Credential <PSCredential>] [<CommonParameters>]",
    parameters: [
      { name: "-Path", description: "Ruta a dividir", required: true },
      { name: "-Parent", description: "Retorna el directorio padre", required: false },
      { name: "-Leaf", description: "Retorna el nombre del archivo o última parte", required: false },
      { name: "-LeafBase", description: "Retorna nombre sin extensión", required: false },
      { name: "-Extension", description: "Retorna solo la extensión", required: false },
      { name: "-IsAbsolute", description: "Verifica si la ruta es absoluta", required: false }
    ],
    examples: [
      {
        code: "Split-Path -Path 'C:\\Datos\\archivo.txt' -Parent",
        description: "Retorna: C:\\Datos"
      },
      {
        code: "Split-Path -Path 'C:\\Datos\\archivo.txt' -Leaf",
        description: "Retorna: archivo.txt"
      },
      {
        code: "Split-Path -Path 'C:\\Datos\\archivo.txt' -Extension",
        description: "Retorna: .txt"
      },
      {
        code: "Get-ChildItem | ForEach-Object { $_.Name | Split-Path -LeafBase }",
        description: "Extrae nombres de archivo sin extensión"
      },
      {
        code: "Split-Path -Path 'C:\\Ruta' -IsAbsolute",
        description: "Retorna: True (ruta absoluta)"
      },
      {
        code: "Split-Path (Get-Location) -Parent",
        description: "Obtiene el directorio padre del actual"
      }
    ],
    relatedCommands: ["Join-Path", "Resolve-Path", "Get-Item", "Get-ChildItem"],
    tags: ["rutas", "dividir", "parsear", "directorio", "archivo", "extensión"]
  },

  // =========================================
  // COMANDOS DE PROCESOS
  // =========================================
  {
    name: "Get-Process",
    alias: ["gps", "ps"],
    category: "Procesos",
    difficulty: "básico",
    description: "Obtiene los procesos en ejecución en el sistema local o remotos. Muestra uso de CPU, memoria, ID, etc.",
    syntax: "Get-Process [[-Name] <String[]>] [-Id <Int32[]>] [-ComputerName <String[]>] [-Module] [-FileVersionInfo] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del proceso (acepta wildcards)", required: false },
      { name: "-Id", description: "ID del proceso (PID)", required: false },
      { name: "-ComputerName", description: "Equipo remoto para consultar procesos", required: false },
      { name: "-Module", description: "Muestra módulos cargados por el proceso", required: false },
      { name: "-FileVersionInfo", description: "Muestra información de versión del archivo ejecutable", required: false }
    ],
    examples: [
      {
        code: "Get-Process",
        description: "Muestra todos los procesos en ejecución"
      },
      {
        code: "gps -Name chrome",
        description: "Muestra todos los procesos de Google Chrome"
      },
      {
        code: "ps | Where-Object {$_.CPU -gt 100} | Sort-Object CPU -Descending",
        description: "Muestra procesos con más de 100 segundos de CPU"
      },
      {
        code: "Get-Process -Id 1234, 5678",
        description: "Muestra procesos específicos por ID"
      },
      {
        code: "Get-Process | Select-Object Name, Id, CPU, WorkingSet | Format-Table -AutoSize",
        description: "Muestra tabla con métricas clave de rendimiento"
      },
      {
        code: "Get-Process notepad -Module | Select-Object ModuleName, FileName",
        description: "Muestra módulos DLL cargados por Notepad"
      },
      {
        code: "Get-Process -ComputerName SERVIDOR01 | Where-Object {$_.ProcessName -eq 'w3wp'}",
        description: "Obtiene procesos de IIS en un servidor remoto"
      },
      {
        code: "gps | Sort-Object WorkingSet -Descending | Select-Object -First 5",
        description: "Muestra los 5 procesos que más memoria consumen"
      }
    ],
    relatedCommands: ["Stop-Process", "Start-Process", "Get-Service", "Get-WmiObject", "Select-Object", "Sort-Object"],
    tags: ["procesos", "cpu", "memoria", "rendimiento", "monitorización", "task-manager"]
  },
  {
    name: "Stop-Process",
    alias: ["spps", "kill"],
    category: "Procesos",
    difficulty: "intermedio",
    description: "Detiene procesos en ejecución. Puede ser forzado y acepta pipeline. Use con precaución.",
    syntax: "Stop-Process [-Id] <Int32[]> [-PassThru] [-Force] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Id", description: "ID del proceso a detener", required: true },
      { name: "-Name", description: "Nombre del proceso (acepta wildcards)", required: false },
      { name: "-Force", description: "Fuerza el cierre inmediato sin guardar datos", required: false },
      { name: "-PassThru", description: "Retorna el proceso detenido", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-Confirm", description: "Pide confirmación", required: false }
    ],
    examples: [
      {
        code: "Stop-Process -Id 1234",
        description: "Detiene el proceso con ID 1234"
      },
      {
        code: "kill -Name chrome",
        description: "Detiene todos los procesos de Chrome usando alias kill"
      },
      {
        code: "Get-Process notepad | Stop-Process",
        description: "Detiene Notepad usando pipeline"
      },
      {
        code: "Stop-Process -Name 'app*' -WhatIf",
        description: "Simula detener procesos que comienzan con 'app'"
      },
      {
        code: "gps | Where-Object {$_.CPU -gt 1000} | Stop-Process -Force",
        description: "Fuerza cierre de procesos con alto consumo de CPU"
      },
      {
        code: "Stop-Process -Id (Get-Content C:\\pid.txt) -Confirm",
        description: "Lee PID de archivo y pide confirmación antes de detener"
      }
    ],
    relatedCommands: ["Get-Process", "Start-Process", "Wait-Process", "Debug-Process"],
    tags: ["detener", "matar", "procesos", "kill", "forzar", "cerrar"]
  },
  {
    name: "Start-Process",
    alias: ["saps", "start"],
    category: "Procesos",
    difficulty: "intermedio",
    description: "Inicia uno o más procesos en el sistema. Permite controlar ventanas, credenciales y argumentos.",
    syntax: "Start-Process [-FilePath] <String> [[-ArgumentList] <String[]>] [-WorkingDirectory <String>] [-Credential <PSCredential>] [-LoadUserProfile] [-NoNewWindow] [-PassThru] [-Wait] [-WindowStyle <ProcessWindowStyle>] [<CommonParameters>]",
    parameters: [
      { name: "-FilePath", description: "Ruta del ejecutable a iniciar", required: true },
      { name: "-ArgumentList", description: "Argumentos pasados al ejecutable", required: false },
      { name: "-WorkingDirectory", description: "Directorio de trabajo del proceso", required: false },
      { name: "-Credential", description: "Credenciales para ejecutar con otro usuario", required: false },
      { name: "-NoNewWindow", description: "Usa la ventana actual en lugar de crear nueva", required: false },
      { name: "-Wait", description: "Espera hasta que el proceso termine", required: false },
      { name: "-WindowStyle", description: "Estilo: Normal, Hidden, Minimized, Maximized", required: false },
      { name: "-PassThru", description: "Retorna objeto del proceso", required: false }
    ],
    examples: [
      {
        code: "Start-Process notepad.exe",
        description: "Abre Notepad en una nueva ventana"
      },
      {
        code: "saps C:\\app.exe -ArgumentList '/silent', '/install'",
        description: "Instala aplicación en modo silencioso"
      },
      {
        code: "Start-Process chrome.exe 'https://microsoft.com' -WindowStyle Maximized",
        description: "Abre Chrome maximizado con URL específica"
      },
      {
        code: "Start-Process powershell.exe -Verb RunAs",
        description: "Abre PowerShell como administrador"
      },
      {
        code: "Start-Process 'mspaint.exe' -Wait; Write-Host 'Paint cerrado'",
        description: "Abre Paint y espera hasta que se cierre"
      },
      {
        code: "$cred = Get-Credential; Start-Process notepad.exe -Credential $cred",
        description: "Abre Notepad con credenciales de otro usuario"
      },
      {
        code: "Start-Process 'cmd.exe' -WorkingDirectory 'C:\\Proyectos' -NoNewWindow",
        description: "Abre CMD en directorio específico sin nueva ventana"
      },
      {
        code: "Start-Process 'file.txt' -Verb Print",
        description: "Abre archivo con el verbo Imprimir (si está registrado)"
      }
    ],
    relatedCommands: ["Get-Process", "Stop-Process", "Wait-Process", "Invoke-Item"],
    tags: ["iniciar", "ejecutar", "abrir", "procesos", "aplicaciones", "credenciales"]
  },
  {
    name: "Wait-Process",
    alias: ["wps"],
    category: "Procesos",
    difficulty: "intermedio",
    description: "Espera hasta que uno o más procesos terminen antes de continuar. Útil en scripts.",
    syntax: "Wait-Process [-Id] <Int32[]> [-Timeout <Int32>] [<CommonParameters>]",
    parameters: [
      { name: "-Id", description: "ID del proceso a esperar", required: true },
      { name: "-Timeout", description: "Tiempo máximo de espera en segundos", required: false },
      { name: "-Name", description: "Nombre del proceso", required: false }
    ],
    examples: [
      {
        code: "Start-Process notepad.exe; Wait-Process -Name notepad",
        description: "Abre Notepad y espera hasta que se cierre"
      },
      {
        code: "Get-Process setup.exe | Wait-Process -Timeout 300",
        description: "Espera máximo 5 minutos por el proceso setup"
      },
      {
        code: "Wait-Process -Id 1234, 5678",
        description: "Espera hasta que ambos procesos terminen"
      },
      {
        code: "Start-Process backup.exe -PassThru | Wait-Process -Timeout 3600",
        description: "Inicia backup y espera máximo 1 hora"
      }
    ],
    relatedCommands: ["Start-Process", "Stop-Process", "Get-Process", "Wait-Job"],
    tags: ["esperar", "procesos", "sincronización", "scripts", "automatización"]
  },
  {
    name: "Debug-Process",
    alias: ["dbp"],
    category: "Procesos",
    difficulty: "avanzado",
    description: "Adjunta el depurador a uno o más procesos en ejecución para depuración.",
    syntax: "Debug-Process [-Id] <Int32[]> [-PassThru] [<CommonParameters>]",
    parameters: [
      { name: "-Id", description: "ID del proceso a depurar", required: true },
      { name: "-Name", description: "Nombre del proceso", required: false },
      { name: "-PassThru", description: "Retorna objeto del proceso", required: false }
    ],
    examples: [
      {
        code: "Debug-Process -Name miapp",
        description: "Adjunta depurador al proceso miapp"
      },
      {
        code: "Get-Process -Name chrome | Select-Object -First 1 | Debug-Process",
        description: "Depura el primer proceso de Chrome encontrado"
      },
      {
        code: "Debug-Process -Id 5678 -PassThru",
        description: "Depura proceso con ID y retorna objeto"
      }
    ],
    relatedCommands: ["Get-Process", "Start-Process", "Enter-PSHostProcess"],
    tags: ["depurar", "debugger", "vs", "attach", "desarrollo"]
  },

  // =========================================
  // COMANDOS DE SERVICIOS
  // =========================================
  {
    name: "Get-Service",
    alias: ["gsv"],
    category: "Servicios",
    difficulty: "básico",
    description: "Obtiene el estado de servicios en el equipo local o remoto (Windows Services).",
    syntax: "Get-Service [[-Name] <String[]>] [-ComputerName <String[]>] [-DependentServices] [-RequiredServices] [-Include <String[]>] [-Exclude <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio (acepta wildcards)", required: false },
      { name: "-ComputerName", description: "Nombre del equipo remoto", required: false },
      { name: "-DependentServices", description: "Muestra servicios que dependen de este", required: false },
      { name: "-RequiredServices", description: "Muestra servicios requeridos por este", required: false },
      { name: "-Include", description: "Incluye servicios específicos", required: false },
      { name: "-Exclude", description: "Excluye servicios específicos", required: false }
    ],
    examples: [
      {
        code: "Get-Service",
        description: "Muestra todos los servicios y su estado (Running, Stopped, Stopped)"
      },
      {
        code: "gsv -Name spooler",
        description: "Muestra el servicio de cola de impresión"
      },
      {
        code: "Get-Service | Where-Object {$_.Status -eq 'Running'}",
        description: "Muestra solo servicios en ejecución"
      },
      {
        code: "Get-Service -Name *sql*",
        description: "Busca servicios relacionados con SQL Server"
      },
      {
        code: "Get-Service -ComputerName SERVIDOR01 -Name w3svc",
        description: "Consulta estado de servicio IIS en servidor remoto"
      },
      {
        code: "Get-Service -Name BITS -DependentServices",
        description: "Muestra servicios que dependen de Background Intelligent Transfer Service"
      },
      {
        code: "Get-Service -DisplayName 'Windows Update', 'Firewall'",
        description: "Muestra servicios por nombre descriptivo"
      },
      {
        code: "Get-Service | Sort-Object StartType | Format-Table -GroupBy StartType",
        description: "Muestra servicios agrupados por tipo de inicio"
      }
    ],
    relatedCommands: ["Start-Service", "Stop-Service", "Restart-Service", "Set-Service", "New-Service", "Remove-Service"],
    tags: ["servicios", "windows", "administración", "background", "estado", "servidor"]
  },
  {
    name: "Start-Service",
    alias: ["sasv"],
    category: "Servicios",
    difficulty: "intermedio",
    description: "Inicia uno o más servicios detenidos. Requiere permisos de administrador.",
    syntax: "Start-Service [-InputObject <ServiceController[]>] [-Name] <String[]> [-PassThru] [-Include <String[]>] [-Exclude <String[]>] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio a iniciar", required: true },
      { name: "-PassThru", description: "Retorna el servicio iniciado", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-Confirm", description: "Pide confirmación", required: false },
      { name: "-InputObject", description: "Objeto de servicio desde pipeline", required: false }
    ],
    examples: [
      {
        code: "Start-Service -Name spooler",
        description: "Inicia el servicio de cola de impresión"
      },
      {
        code: "Get-Service -Name *sql* | Start-Service",
        description: "Inicia todos los servicios relacionados con SQL"
      },
      {
        code: "Start-Service -Name wuauserv -PassThru",
        description: "Inicia servicio de Windows Update y muestra estado"
      },
      {
        code: "Start-Service -DisplayName 'Windows Firewall' -WhatIf",
        description: "Simula iniciar el Firewall"
      },
      {
        code: "Get-Service | Where-Object {$_.StartType -eq 'Automatic' -and $_.Status -eq 'Stopped'} | Start-Service",
        description: "Inicia servicios automáticos que están detenidos"
      }
    ],
    relatedCommands: ["Stop-Service", "Restart-Service", "Get-Service", "Set-Service"],
    tags: ["iniciar", "servicio", "arrancar", "administrador", "background"]
  },
  {
    name: "Stop-Service",
    alias: ["spsv"],
    category: "Servicios",
    difficulty: "intermedio",
    description: "Detiene uno o más servicios en ejecución. Requiere permisos de administrador.",
    syntax: "Stop-Service [-InputObject <ServiceController[]>] [-Name] <String[]> [-PassThru] [-Force] [-NoWait] [-Include <String[]>] [-Exclude <String[]>] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio a detener", required: true },
      { name: "-Force", description: "Fuerza el corte inmediato del servicio", required: false },
      { name: "-NoWait", description: "No espera a que el servicio se detenga", required: false },
      { name: "-PassThru", description: "Retorna el servicio detenido", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-InputObject", description: "Objeto de servicio desde pipeline", required: false }
    ],
    examples: [
      {
        code: "Stop-Service -Name spooler",
        description: "Detiene el servicio de cola de impresión"
      },
      {
        code: "Get-Service -Name *sql* | Stop-Service -Force -NoWait",
        description: "Detiene servicios SQL forzadamente sin esperar"
      },
      {
        code: "Stop-Service -DisplayName 'Servicio Web' -WhatIf",
        description: "Simula detener servicio web"
      },
      {
        code: "Stop-Service -Name wuauserv -Force",
        description: "Fuerza detención del servicio de Windows Update"
      },
      {
        code: "Get-Service | Where-Object {$_.Status -eq 'Running' -and $_.StartType -eq 'Manual'} | Stop-Service",
        description: "Detiene servicios manuales que están ejecutándose"
      }
    ],
    relatedCommands: ["Start-Service", "Restart-Service", "Get-Service", "Set-Service"],
    tags: ["detener", "parar", "servicio", "administrador", "corte"]
  },
  {
    name: "Restart-Service",
    alias: ["rsv"],
    category: "Servicios",
    difficulty: "intermedio",
    description: "Detiene y luego inicia uno o más servicios. Útil para aplicar cambios.",
    syntax: "Restart-Service [-InputObject <ServiceController[]>] [-Name] <String[]> [-PassThru] [-Force] [-Include <String[]>] [-Exclude <String[]>] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio a reiniciar", required: true },
      { name: "-Force", description: "Fuerza reinicio incluso si tiene dependencias", required: false },
      { name: "-PassThru", description: "Retorna el servicio reiniciado", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-Include", description: "Incluye servicios específicos", required: false },
      { name: "-Exclude", description: "Excluye servicios específicos", required: false }
    ],
    examples: [
      {
        code: "Restart-Service -Name spooler",
        description: "Reinicia servicio de cola de impresión"
      },
      {
        code: "Get-Service w3svc | Restart-Service -Force",
        description: "Reinicia servicio IIS forzado"
      },
      {
        code: "Restart-Service -DisplayName 'SQL Server*' -WhatIf",
        description: "Simula reiniciar todos los servicios de SQL Server"
      },
      {
        code: "Get-Service | Where-Object {$_.Status -eq 'Running' -and $_.CanStop} | Restart-Service",
        description: "Reinicia todos los servicios que se pueden detener"
      }
    ],
    relatedCommands: ["Start-Service", "Stop-Service", "Get-Service", "Set-Service"],
    tags: ["reiniciar", "reboot", "servicio", "refrescar", "aplicar-cambios"]
  },
  {
    name: "Set-Service",
    alias: ["ssv"],
    category: "Servicios",
    difficulty: "avanzado",
    description: "Cambia propiedades de un servicio: tipo de inicio, descripción, estado. Requiere administrador.",
    syntax: "Set-Service [-InputObject <ServiceController[]>] [-Name] <String> [-DisplayName <String>] [-Description <String>] [-StartupType <ServiceStartupType>] [-Status <String>] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio", required: true },
      { name: "-DisplayName", description: "Nuevo nombre descriptivo", required: false },
      { name: "-Description", description: "Nueva descripción del servicio", required: false },
      { name: "-StartupType", description: "Tipo: Automatic, Manual, Disabled, AutomaticDelayedStart", required: false },
      { name: "-Status", description: "Estado Running, Stopped, Paused", required: false },
      { name: "-PassThru", description: "Retorna el servicio modificado", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false }
    ],
    examples: [
      {
        code: "Set-Service -Name bits -StartupType Automatic",
        description: "Cambia servicio BITS a inicio automático"
      },
      {
        code: "Get-Service -Name *sql* | Set-Service -StartupType Manual",
        description: "Cambia todos los servicios SQL a inicio manual"
      },
      {
        code: "Set-Service -Name wuauserv -Description 'Gestiona actualizaciones de Windows'",
        description: "Asigna descripción al servicio de Windows Update"
      },
      {
        code: "Set-Service -Name 'MiServicio' -Status Running -PassThru",
        description: "Inicia servicio específico"
      },
      {
        code: "Set-Service -Name spooler -StartupType Disabled -WhatIf",
        description: "Simula deshabilitar el servicio de impresión"
      }
    ],
    relatedCommands: ["New-Service", "Get-Service", "Start-Service", "Stop-Service", "Remove-Service"],
    tags: ["configurar", "servicio", "inicio", "tipo", "descripción", "propiedades"]
  },
  {
    name: "New-Service",
    alias: [],
    category: "Servicios",
    difficulty: "avanzado",
    description: "Crea un nuevo servicio de Windows. Requiere privilegios de administrador.",
    syntax: "New-Service [-Name] <String> [-BinaryPathName] <String> [-DisplayName <String>] [-Description <String>] [-StartupType <ServiceStartupType>] [-Credential <PSCredential>] [-DependsOn <String[]>] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del nuevo servicio", required: true },
      { name: "-BinaryPathName", description: "Ruta completa al ejecutable del servicio", required: true },
      { name: "-DisplayName", description: "Nombre descriptivo visible", required: false },
      { name: "-Description", description: "Descripción del servicio", required: false },
      { name: "-StartupType", description: "Automatic, Manual, Disabled", required: false },
      { name: "-Credential", description: "Cuenta bajo la que corre el servicio", required: false },
      { name: "-DependsOn", description: "Servicios de los que depende", required: false }
    ],
    examples: [
      {
        code: "New-Service -Name 'MiAppServicio' -BinaryPathName 'C:\\App\\servicio.exe' -DisplayName 'Mi Aplicación' -StartupType Automatic",
        description: "Crea nuevo servicio con inicio automático"
      },
      {
        code: "New-Service -Name 'Monitor' -BinaryPathName 'C:\\Scripts\\monitor.ps1' -Credential (Get-Credential)",
        description: "Crea servicio que ejecuta script con credenciales específicas"
      }
    ],
    relatedCommands: ["Get-Service", "Set-Service", "Remove-Service", "Start-Service", "Stop-Service"],
    tags: ["crear-servicio", "servidor", "background", "instalar", "administrador"]
  },
  {
    name: "Remove-Service",
    alias: [],
    category: "Servicios",
    difficulty: "avanzado",
    description: "Elimina un servicio de Windows permanentemente. Requiere administrador.",
    syntax: "Remove-Service [-InputObject <ServiceController[]>] [-Name] <String[]> [-WhatIf] [-Confirm] [<CommonParameters>]",
    parameters: [
      { name: "-Name", description: "Nombre del servicio a eliminar", required: true },
      { name: "-InputObject", description: "Objeto de servicio desde pipeline", required: false },
      { name: "-WhatIf", description: "Simula la operación", required: false },
      { name: "-Confirm", description: "Pide confirmación", required: false }
    ],
    examples: [
      {
        code: "Remove-Service -Name 'MiAppServicio'",
        description: "Elimina el servicio MiAppServicio"
      },
      {
        code: "Get-Service -Name Test* | Remove-Service -WhatIf",
        description: "Simula eliminar servicios que comienzan con 'Test'"
      },
      {
        code: "Stop-Service -Name MiApp; Remove-Service -Name MiApp",
        description: "Primero detiene y luego elimina el servicio"
      }
    ],
    relatedCommands: ["New-Service", "Get-Service", "Set-Service", "Stop-Service"],
    tags: ["eliminar-servicio", "desinstalar", "limpiar", "administrador"]
  },

  // =========================================
  // COMANDOS DE RED
  // =========================================
  {
    name: "Test-Connection",
    alias: [],
    category: "Red",
    difficulty: "básico",
    description: "Envía paquetes ICMP (ping) para probar conectividad de red con uno o más equipos.",
    syntax: "Test-Connection [-ComputerName] <String[]> [-Count <Int32>] [-Delay <Int32>] [-BufferSize <Int32>] [-TimeToLive <Int32>] [-Source <String>] [-TargetName <String>] [-Ping] [-IPv4] [-IPv6] [-Verbose] [<CommonParameters>]",
    parameters: [
      { name: "-ComputerName", description: "Nombre o IP del equipo remoto", required: true },
      { name: "-Count", description: "Número de pings a enviar (default: 4)", required: false },
      { name: "-Delay", description: "Intervalo entre pings en segundos", required: false },
      { name: "-BufferSize", description: "Tamaño del buffer en bytes", required: false },
      { name: "-TimeToLive", description: "Valor TTL", required: false },
      { name: "-Source", description: "Equipo origen (para múltiples saltos)", required: false },
      { name: "-IPv4", description: "Fuerza uso de IPv4", required: false },
      { name: "-IPv6", description: "Fuerza uso de IPv6", required: false },
      { name: "-Verbose", description: "Muestra información detallada", required: false }
    ],
    examples: [
      {
        code: "Test-Connection www.google.com",
        description: "Realiza ping a Google (4 paquetes por defecto)"
      },
      {
        code: "Test-Connection -ComputerName 192.168.1.1 -Count 2",
        description: "Envía solo 2 pings a la IP especificada"
      },
      {
        code: "Test-Connection servidor01,servidor02,servidor03",
        description: "Ping múltiples servidores simultáneamente"
      },
      {
        code: "Test-Connection -ComputerName 8.8.8.8 -BufferSize 1024 -TimeToLive 128",
        description: "Ping con buffer grande y TTL específico"
      },
      {
        code: "if (Test-Connection -ComputerName DC01 -Count 1 -Quiet) { Write-Host 'En línea' }",
        description: "Uso en script para verificar conectividad (Quiet retorna boolean)"
      },
      {
        code: "Test-Connection -ComputerName 192.168.1.0 -Source 10.0.0.1",
        description: "Ping desde equipo origen específico (requiere permisos)"
      },
      {
        code: "1..254 | ForEach-Object { Test-Connection -ComputerName \"192.168.1.$_\" -Count 1 -Delay 0.5 }",
        description: "Escaneo de red completo del segmento /24"
      },
      {
        code: "Test-Connection -ComputerName ipv6.google.com -IPv6",
        description: "Fuerza conexión IPv6"
      }
    ],
    relatedCommands: ["Test-NetConnection", "Invoke-WebRequest", "Get-NetIPConfiguration", "ping", "tracert"],
    tags: ["ping", "icmp", "conectividad", "red", "diagnóstico", "monitoreo", "ip"]
  },
  {
    name: "Test-NetConnection",
    alias: [],
    category: "Red",
    difficulty: "intermedio",
    description: "Herramienta de diagnóstico de red avanzada. Comprueba conectividad, puertos y rutas.",
    syntax: "Test-NetConnection [[-ComputerName] <String>] [-Port <Int32>] [-InformationLevel <String>] [-DiagnoseRouting] [-ConstrainSourceAddress <String>] [-TraceRoute] [-Hops <Int32>] [-Detailed] [<CommonParameters>]",
    parameters: [
      { name: "-ComputerName", description: "Nombre o IP destino", required: false },
      { name: "-Port", description: "Puerto TCP a probar", required: false },
      { name: "-InformationLevel", description: "Nivel de detalle: Quiet, Detailed", required: false },
      { name: "-TraceRoute", description: "Realiza traceroute", required: false },
      { name: "-Hops", description: "Máximo número de saltos para traceroute", required: false },
      { name: "-DiagnoseRouting", description: "Diagnostica problemas de enrutamiento", required: false },
      { name: "-ConstrainSourceAddress", description: "Restringe dirección IP fuente", required: false },
      { name: "-Detailed", description: "Muestra información detallada", required: false }
    ],
    examples: [
      {
        code: "Test-NetConnection www.microsoft.com",
        description: "Prueba conectividad básica y muestra información de red"
      },
      {
        code: "Test-NetConnection -ComputerName 192.168.1.100 -Port 3389",
        description: "Prueba si el puerto RDP (3389) está abierto"
      },
      {
        code: "Test-NetConnection -ComputerName google.com -TraceRoute",
        description: "Hace traceroute hasta Google"
      },
      {
        code: "Test