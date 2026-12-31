/** Brazilian Portuguese (pt-BR) UI strings for the BBSIA / LIIA-Enap adaptation of MUCGPT. */
export const ptBRTranslations = {
    external_link: {
        title: "Abrir conexão externa?",
        description: "Este link leva a um site fora dos domínios permitidos.",
        stripped_params: "Observação: os parâmetros do link foram removidos por motivos de segurança.",
        stripped_params_detail: "(Tudo o que vem depois de “?” e a âncora depois de “#”.)",
        open: "Abrir",
        cancel: "Cancelar",
        allow_session: "Não perguntar novamente para este URL (nesta sessão)"
    },
    greetings: {
        morning: {
            named: ["Bom dia, {{user}}!", "Bom dia, {{user}}.", "Tenha um ótimo começo de dia, {{user}}."],
            nameless: ["Bom dia!", "Bom dia.", "Tenha um ótimo começo de dia."]
        },
        midday: {
            named: ["Olá, {{user}}!", "Bom meio-dia, {{user}}.", "Olá, {{user}}, espero que o seu dia esteja indo bem!"],
            nameless: ["Olá!", "Bom meio-dia!", "Espero que o seu dia esteja indo bem!"]
        },
        afternoon: {
            named: ["Boa tarde, {{user}}!", "Tenha uma boa tarde, {{user}}.", "Olá, {{user}}, como vai?"],
            nameless: ["Boa tarde!", "Tenha uma boa tarde!", "Olá, como vai hoje?"]
        },
        evening: {
            named: ["Boa noite, {{user}}!", "Tenha uma boa noite, {{user}}.", "Olá, {{user}}, o que tem para esta noite?"],
            nameless: ["Boa noite!", "Tenha uma boa noite!", "Olá, o que tem para esta noite?"]
        },
        night: {
            named: ["Olá, {{user}}, o que ainda está na sua lista?"],
            nameless: ["Olá, o que ainda está na sua lista?"]
        },
        monday: {
            named: ["Tenha um ótimo começo de semana, {{user}}!", "Que esta seja uma boa semana, {{user}}."],
            nameless: ["Tenha um ótimo começo de semana!", "Que esta seja uma boa semana!"]
        },
        friday: {
            named: ["Boa sexta-feira, {{user}}!", "Quase fim de semana, {{user}}!"],
            nameless: ["Boa sexta-feira!", "Quase fim de semana!"]
        },
        event_christmas: {
            named: ["Boas festas, {{user}}!", "Desejo a você festas tranquilas, {{user}}!", "Uma temporada de inverno aconchegante, {{user}}."],
            nameless: ["Boas festas!", "Desejo a você festas tranquilas!", "Uma temporada de inverno aconchegante!"]
        },
        event_new_years_eve: {
            named: [
                "Tudo de melhor para o ano novo, {{user}}!",
                "Desejo a você dias tranquilos de fim de ano, {{user}}.",
                "Este ano está quase no fim, {{user}}!"
            ],
            nameless: ["Tudo de melhor para o ano novo!", "Desejo a você dias tranquilos de fim de ano.", "Este ano está quase no fim!"]
        },
        event_new_year: {
            named: ["Feliz Ano Novo, {{user}}!", "Desejo a você um ótimo ano novo, {{user}}!", "Boas-vindas ao ano novo, {{user}}!"],
            nameless: ["Feliz Ano Novo!", "Desejo a você um ótimo ano novo!", "Boas-vindas ao ano novo!"]
        },
        general: {
            named: [
                "Olá, {{user}}, em que você está trabalhando hoje?",
                "Que bom ver você, {{user}}.",
                "O que vamos fazer hoje?",
                "Por onde começamos, {{user}}?",
                "Vamos começar!",
                "Como posso ajudar você, {{user}}?",
                "O que você gostaria de saber?"
            ],
            nameless: [
                "Em que você está trabalhando hoje?",
                "Que bom ver você.",
                "O que vamos fazer hoje?",
                "Por onde começamos?",
                "Vamos começar!",
                "Como posso ajudar você?",
                "O que você gostaria de saber?"
            ]
        }
    },
    header: {
        nutzungsbedingungen: "Termos de uso",
        create_assistant: "Criar assistente",
        go_to_tutorials_aria: "Ir para tutoriais e guias",
        go_to_tutorials: "Tutoriais"
    },
    keyboard_shortcuts: {
        title: "Atalhos de teclado",
        new_chat: "Iniciar uma nova conversa",
        toggle_sidebar: "Abrir ou fechar a barra lateral",
        assistant_switcher: "Trocar de assistente (em uma conversa vazia)",
        focus_composer: "Ir para o campo de mensagem",
        show_overview: "Mostrar atalhos de teclado",
        keys: {
            ctrl: "Ctrl",
            shift: "Shift",
            space: "Espaço",
            escape: "Esc"
        }
    },
    chat_header: {
        free_chat: "Conversa livre",
        switch_description: "Trocar de assistente",
        new_chat_description: "Iniciar uma nova conversa, livre ou com um assistente",
        picker_label: "Escolher um assistente",
        search_placeholder: "Pesquisar assistentes",
        recent: "Usados recentemente",
        own: "Meus assistentes",
        subscribed: "Assistentes inscritos",
        no_results: "Nenhum assistente correspondente encontrado",
        results_count_one: "1 assistente encontrado",
        results_count_other: "{{count}} assistentes encontrados",
        loading: "Carregando assistentes …",
        load_error: "Não foi possível carregar os assistentes.",
        discover_all: "Descobrir todos os assistentes",
        restart_selection: "Nova conversa",
        hint: {
            title: "Novo: escolha um assistente aqui mesmo",
            text: "Alterne aqui entre a conversa livre e os seus assistentes. Em uma conversa em andamento, isso inicia uma nova conversa.",
            got_it: "Entendi",
            open_switcher: "Abrir seleção",
            close: "Fechar dica"
        }
    },
    app_sidebar: {
        home: "Início",
        assistants: "Assistentes",
        new_chat: "Nova conversa",
        go_home: "Ir para a página inicial",
        go_assistants: "Ir para a visão geral de assistentes",
        start_new_chat: "Iniciar uma nova conversa",
        preferences_and_help: "Configurações e ajuda",
        open_navigation: "Abrir barra lateral",
        close_navigation: "Fechar barra lateral",
        resize_navigation: "Alternar a navegação pela alça da borda",
        legal_review: "Revisão jurídica",
        go_legal_review: "Abrir revisões jurídicas",
        admin_assistants: "Todos os assistentes",
        go_admin_assistants: "Abrir todos os assistentes"
    },
    empty_chat: {
        recent_assistants: "Usados recentemente",
        recommended_assistants: "Assistentes recomendados",
        all_assistants: "Todos os assistentes",
        recommended_badge: "Recomendado"
    },
    chat: {
        prompt: "Faça uma pergunta ou envie um documento",
        prompt_no_upload: "Faça uma pergunta",
        answer_loading: "Gerando resposta",
        activity_running_tool: "Usando {{tool}}",
        activity_steps_one: "1 etapa",
        activity_steps_other: "{{count}} etapas",
        activity_step_failed: "falhou",
        activity_step_rejected: "recusado",
        activity_rejected_count: "{{count}} recusados",
        tool_approval_title: "O MUCGPT quer usar {{tool}}",
        tool_approval_position: "{{current}} de {{total}}",
        tool_approval_sent: "Estes detalhes serão enviados",
        tool_approval_classification_public: "{{tool}} está aprovado apenas para dados públicos",
        tool_approval_classification_internal: "{{tool}} está aprovado para dados internos, mas não para dados confidenciais",
        tool_approval_classification_confidential: "{{tool}} também está aprovado para dados confidenciais",
        tool_approval_approve: "Enviar",
        tool_approval_reject: "Não enviar",
        tool_approval_approve_label: "Enviar solicitação para {{tool}}",
        tool_approval_reject_label: "Não enviar solicitação para {{tool}}",
        image_show: "Mostrar imagem",
        image_hide: "Não mostrar",
        image_load_failed:
            "Não foi possível exibir a imagem. O endereço pode ter sido encurtado por motivos de segurança, ou a imagem não existe mais nesse local.",
        image_load_too_small: "A imagem é pequena demais para ser exibida.",
        activity_failed_count: "{{count}} com falha",
        activity_duration: "{{seconds}} s",
        activity_evaluating: "Analisando os resultados",
        activity_thinking_stages: ["Pensando", "Ainda pensando", "Esta é difícil – quase lá"],
        show_ag_ui_events: "Mostrar eventos AG-UI",
        usage_context: "Uso",
        usage_context_summary: "Uso: {{used}} / {{max}} tokens ({{percent}}%)",
        usage_context_summary_no_max: "Uso: {{used}} tokens",
        usage_cost: "Custo (estimado): {{cost}}",
        usage_help_context:
            "A janela de contexto guarda as mensagens mais recentes. Quando ela estiver cheia, o MUCGPT não poderá aceitar novas mensagens até você iniciar uma nova conversa.",
        usage_help_context_warning_lead: "O contexto está ficando apertado.",
        usage_help_context_warning_detail: "Quando estiver cheio, o MUCGPT não poderá aceitar novas mensagens até você iniciar uma nova conversa.",
        usage_nudge_warning_detail:
            "Iniciar uma nova conversa não levará este histórico adiante. Você também pode continuar escrevendo até o contexto ficar cheio; depois disso, o MUCGPT não poderá aceitar novas mensagens.",
        usage_help_context_critical_lead: "O contexto está quase cheio.",
        usage_help_context_critical_detail: "Em breve, o MUCGPT não poderá aceitar novas mensagens. Considere iniciar uma nova conversa.",
        usage_full_warning_lead: "O contexto está cheio.",
        usage_full_warning_detail: "O MUCGPT não pode aceitar novas mensagens. Inicie uma nova conversa para continuar.",
        usage_nudge_title: "Esta conversa está ficando muito longa.",
        usage_nudge_description: "O MUCGPT pode em breve não conseguir levar em conta o conteúdo anterior.",
        usage_nudge_later: "Mais tarde",
        usage_warning_title: "Esta conversa está muito longa.",
        usage_warning_description:
            "Iniciar uma nova conversa não levará este histórico adiante, mas devolve ao MUCGPT o contexto completo para novas mensagens.",
        usage_start_new_chat: "Iniciar uma nova conversa",
        usage_dismiss_warning: "Dispensar aviso",
        follow_up_actions: {
            shorter: "Menos detalhes",
            longer: "Mais detalhes",
            formal: "Mais formal",
            informal: "Mais informal",
            shorter_prompt:
                "Reescreva sua última mensagem em um novo texto, mais curto, que transmita o conteúdo original de forma mais concisa e impactante. Este texto deve incluir as informações mais importantes e melhorar a compreensão de quem lê.",
            longer_prompt:
                "Reescreva sua última mensagem em um novo texto, mais longo, que amplie o conteúdo original com mais detalhes e informações de contexto. Este texto deve aprofundar a compreensão de quem lê e oferecer uma visão mais completa do tema.",
            formal_prompt:
                "Reescreva sua última mensagem em um novo texto formal que apresente o conteúdo original em um estilo de escrita acadêmica. Este texto deve ter uma estrutura clara, usar linguagem precisa e factual e oferecer a quem lê uma experiência de leitura profissional.",
            informal_prompt:
                "Reescreva sua última mensagem em um novo texto, mais informal, que transmita o conteúdo original em um estilo de escrita descontraído. Este texto deve oferecer a quem lê uma experiência de leitura leve, usando linguagem fácil de entender e, se for adequado, incluindo elementos de humor."
        }
    },
    canvas: {
        toggle: "Abrir área de trabalho",
        panel_title: "Área de trabalho",
        status_writing: "O agente está escrevendo…",
        limit_warning: "Texto longo demais: a seção em cinza não é lida pelo agente, mas permanece salva com a conversa.",
        limit_reject_blocked: "Não foi possível rejeitar a alteração. Encurte o texto fora das alterações marcadas e tente novamente.",
        limit_persist_notice:
            "O documento ultrapassa o limite de persistência. Ele continua legível e exportável, mas o agente não o editará — reduza o conteúdo para reativar a edição pelo agente.",
        split_divider: "Redimensionar área de trabalho",
        empty_state: "Área de trabalho vazia",
        empty_state_hint: "Escreva o seu rascunho aqui ou deixe o agente iniciar o primeiro texto.",
        context_menu: {
            open: "Ações da área de trabalho",
            insert_into_chat: "Transferir para a conversa",
            agent_revise: "Deixar o agente revisar isto",
            agent_revise_template: "Revise o seguinte trecho selecionado da área de trabalho:\n\n{{selection}}"
        },
        review: {
            pending_one: "1 alteração para revisar",
            pending_other: "{{count}} alterações para revisar",
            hint: "Clique no texto novo destacado para aceitar uma alteração. Clique no texto removido riscado para rejeitá-la. Os botões ✓ e ✕ ao lado de cada alteração também podem ser usados pelo teclado. Alterações não revisadas são aplicadas automaticamente com a próxima mensagem ao assistente.",
            accept_all: "Aceitar todas",
            reject_all: "Rejeitar todas",
            added_text: "Texto adicionado:",
            removed_text: "Texto removido:",
            accept_new: "Aceitar texto novo",
            keep_old: "Manter texto antigo",
            remove_old: "Remover texto antigo",
            remove_new: "Remover texto novo"
        },
        toolbar: {
            label: "Ferramentas da área de trabalho",
            undo: "Desfazer",
            redo: "Refazer",
            bold: "Negrito",
            italic: "Itálico",
            underline: "Sublinhado",
            heading_1: "Título 1",
            heading_2: "Título 2",
            heading_3: "Título 3",
            bullet_list: "Lista com marcadores",
            ordered_list: "Lista numerada",
            insert_table: "Inserir tabela",
            table_add_row_above: "Adicionar linha acima",
            table_add_row_below: "Adicionar linha abaixo",
            table_add_column_before: "Adicionar coluna antes",
            table_add_column_after: "Adicionar coluna depois",
            table_delete_row: "Excluir linha",
            table_delete_column: "Excluir coluna",
            table_delete_table: "Excluir tabela",
            save_version: "Salvar versão",
            export: "Exportar",
            export_md: "Markdown (.md)",
            export_pdf: "PDF (.pdf)",
            export_word: "Word (.docx)",
            export_excel: "Excel (.xlsx)",
            export_failed: "Falha na exportação",
            export_started: "Exportação criada – '{{filename}}' foi salvo na pasta de downloads.",
            export_failed_message: "A exportação para {{target}} falhou. Tente novamente.",
            export_images_failed_title: "Algumas imagens estão faltando na exportação '{{filename}}'",
            export_images_failed_intro: "Estas imagens não puderam ser incluídas na exportação:",
            export_images_failure_forbidden_one: "1 imagem não pôde ser baixada automaticamente",
            export_images_failure_forbidden_other: "{{count}} imagens não puderam ser baixadas automaticamente",
            export_images_failure_unsupported_one: "1 imagem tem um tipo de arquivo não suportado por esta exportação",
            export_images_failure_unsupported_other: "{{count}} imagens têm um tipo de arquivo não suportado por esta exportação",
            export_images_failure_too_large_one: "1 imagem é grande demais para a exportação",
            export_images_failure_too_large_other: "{{count}} imagens são grandes demais para a exportação",
            export_images_failure_error_one: "1 URL de imagem não pôde ser baixada devido a um erro",
            export_images_failure_error_other: "{{count}} URLs de imagem não puderam ser baixadas devido a um erro",
            export_images_failure_load_failed_one: "1 URL de imagem não pôde ser carregada",
            export_images_failure_load_failed_other: "{{count}} URLs de imagem não puderam ser carregadas",
            close: "Fechar área de trabalho"
        },
        fragment: {
            title: "Área de trabalho",
            copy: "Copiar para a área de trabalho",
            copy_tooltip: "Abre a área de trabalho e substitui o conteúdo por este texto"
        },
        versions: {
            title: "Versões",
            manual_group: "Versões salvas",
            auto_group: "Histórico",
            restore: "Restaurar",
            close: "Fechar versões",
            diff_caption: "Diferença em relação ao texto atual",
            no_difference: "Nenhuma diferença em relação ao texto atual",
            empty: "Nenhuma versão salva ainda.",
            source_manual: "Salva manualmente",
            source_agent: "Antes da alteração do agente",
            source_agent_result: "Depois da alteração do agente",
            source_restore: "Restaurada",
            source_restore_before: "Antes da restauração",
            source_autosave: "Backup automático",
            source_cleared: "Limpa",
            source_local: "Somente local (substituída)"
        }
    },
    version: {
        header: "O que há de novo?",
        added: "Adicionado",
        fixed: "Corrigido",
        changed: "Alterado"
    },
    common: {
        open_menu: "Abrir menu",
        close_menu: "Fechar menu",
        info_link_button_label: "Mais informações sobre {{name}} (abre em uma nova aba)",
        skip_to_content: "Ir para o conteúdo principal",
        main_navigation: "Navegação principal",
        home_link: "Ir para a página inicial",
        environment_label: "Ambiente: {{env}}",
        footer_credit: "Feito com ❤️ & ☕ por",
        user_settings: "Configurações do usuário",
        my_profile: "Meu perfil",
        main_content: "Conteúdo principal",
        settings: "Configurações",
        language: "Idioma",
        messages: "Mensagens",
        starter_prompts: "Mensagens iniciais",
        sidebar_show: "Mostrar barra lateral",
        sidebar_hide: "Ocultar barra lateral",
        cancel: "Cancelar",
        close: "Fechar",
        create: "Criar",
        back: "Voltar",
        ok: "OK",
        next: "Avançar",
        loading: "Carregando...",
        language_names: {
            "pt-BR": "Português (Brasil)",
            DE: "Alemão",
            EN: "Inglês",
            BA: "Bávaro",
            FR: "Francês",
            UK: "Ucraniano"
        },
        edit: "Editar",
        delete: "Excluir",
        errors: {
            config_not_loaded: "Não foi possível carregar a configuração.",
            failed_to_load_config: "Falha ao carregar a configuração.",
            configuration_error: "Erro de configuração",
            unauthorized_title: "Acesso negado",
            unauthorized_message: "Olá, {{name}}, você não tem permissão para acessar este aplicativo.",
            assistants_busy: "Os assistentes não estão disponíveis no momento devido ao alto volume de solicitações. Tente novamente em alguns minutos.",
            unauthorized_link_text: "Obter permissão",
            provider: {
                details: "Mostrar detalhes",
                details_title: "Detalhes do erro",
                copy_details: "Copiar detalhes",
                details_copied: "Copiado",
                details_copy_failed: "Falha ao copiar",
                close_details: "Fechar",
                unknown: "Ocorreu um erro na conversa. Tente novamente.",
                document_unavailable: 'Pelo menos um documento anexado não está mais disponível. Verifique o status dos seus documentos em "{{documents}}".',
                content_filter: "A resposta foi bloqueada pelo filtro de conteúdo. A conversa não pode continuar aqui.",
                rate_limited: "O serviço de IA está com carga elevada no momento. Tente novamente em breve.",
                authentication: "Não foi possível entrar no serviço de IA. Entre em contato com o suporte.",
                permission_denied: "O MUCGPT não tem permissão para usar este modelo. Entre em contato com o suporte.",
                model_not_found: "O modelo selecionado não está disponível no serviço de IA. Escolha outro modelo.",
                context_length_exceeded: "Esta conversa é longa demais para o modelo. Inicie uma nova conversa ou encurte a sua mensagem.",
                request_timeout: "O serviço de IA não respondeu a tempo. Tente novamente.",
                connection_error: "O serviço de IA está inacessível no momento. Tente novamente mais tarde.",
                server_error: "O serviço de IA informou um erro interno. Tente novamente mais tarde."
            }
        }
    },
    discovery: {
        title: "Assistentes",
        subtitle: "Encontre e gerencie assistentes para as suas tarefas recorrentes.",
        reset_mock_data: "Redefinir dados simulados",
        reset_mock_data_confirm_title: "Redefinir dados simulados?",
        reset_mock_data_confirm_message:
            "Os assistentes simulados e os dados de cenário serão restaurados ao estado inicial. Os seus outros assistentes e conversas locais serão mantidos."
    },
    document_library: {
        nav_label: "Meus documentos",
        nav_aria: "Ir para meus documentos",
        page_title: "Meus documentos",
        quota: "{{used}} de no máx. {{limit}} documentos",
        drop_active: "Solte os arquivos aqui para enviar",
        usage: "{{used}} de {{limit}}",
        upload: "Enviar",
        refresh: "Recarregar",
        loading: "Processando…",
        empty_title: "Ainda não há documentos",
        empty_message: "Arraste arquivos para cá ou envie-os para usá-los nos chats.",
        empty_browser_hint: "Você ainda tem documentos neste navegador. Transfira-os abaixo.",
        processing: "Processando",
        deleting: "Exclusão pendente · exclua de novo para tentar outra vez",
        new_chat: "Novo chat",
        new_chat_aria: "Iniciar um novo chat com {{name}}",
        delete: "Excluir {{name}}",
        delete_confirm_title: "Excluir documento?",
        delete_confirm_message: "{{name}} será excluído de forma permanente. Os chats que usam o documento não poderão mais lê-lo depois.",
        error: "Não foi possível atualizar seus documentos.",
        unavailable_name: "Documento indisponível",
        restore_failed_title: "Não foi possível restaurar a seleção de documentos",
        restore_failed_message: "O chat foi aberto sem os documentos salvos. Confira “Meus documentos” e selecione os documentos de novo.",
        menu_trigger: "Adicionar documentos",
        upload_file: "Enviar arquivo",
        library_full: "Você já tem {{used}} de {{limit}} documentos. Exclua um documento primeiro.",
        select_from_library: "Dos meus documentos",
        limit_reached: "Limite atingido",
        manage: "Gerenciar meus documentos",
        menu_empty: "Ainda não há documentos enviados.",
        menu_browser_documents_hint: "Você ainda tem documentos neste navegador. Transfira-os em “Gerenciar meus documentos”.",
        menu_loading: "Carregando documentos…",
        menu_load_failed: "Não foi possível carregar os documentos.",
        chips_label: "Documentos neste chat",
        chips_show_more: "Mostrar mais {{count}} documentos",
        chips_show_less: "Mostrar menos",
        chip_processing: "processando",
        announce_ready: "{{name}} está pronto",
        announce_removed: "{{name}} removido",
        announce_upload_cancelled: "Envio de {{name}} cancelado",
        cancel_upload: "Cancelar envio de {{name}}",
        chip_unavailable: "não está mais disponível",
        remove: "Remover {{name}}",
        chip_stop_using: "Parar de usar {{name}}",
        chip_stop_using_hint: "Parar de usar. O conteúdo já lido permanece no histórico do chat.",
        retry_upload: "Enviar {{name}} de novo",
        send_blocked_unavailable: "Remova os documentos que não estão mais disponíveis para enviar.",
        send_blocked_title: "Documentos ainda não estão prontos",
        send_blocked_message: "Aguarde o término de todos os envios e remova os documentos que não estão mais disponíveis. Depois você pode enviar.",
        duplicate_title: "Já está nos seus documentos",
        duplicate_message: "O documento existente foi usado: {{names}}",
        duplicate_upload_anyway: "Enviar mesmo assim",
        save_question: "Salvar este documento?",
        pending_review: "Revisão pendente · continuar",
        pending_review_badge: "Revisão pendente",
        more_actions: "Mais ações para {{name}}",
        review_and_edit: "Revisar e editar",
        reclassify_action: "Reclassificar",
        classification_tooltip_changed: "{{dimension}}: {{final}} (originalmente {{source}})",
        review_deferred_title: "{{name}} não foi anexado",
        review_deferred_message: "O documento precisa ser revisado e liberado primeiro. Você pode fazer isso a qualquer momento em “Meus documentos”.",
        resume_review: "Continuar revisão",
        review_title: "Revisar documento: {{name}}",
        classification_title: "Como este documento está classificado?",
        classification_step: "{{current}} de {{total}}",
        classification_help: "Sobre os níveis",
        classification_blocked: "Documentos classificados como {{level}} não podem ser enviados.",
        classification_blocked_personal_data: "Documentos com dados pessoais não podem ser enviados.",
        classification_personal_data_question: "Este documento contém dados pessoais?",
        classification_not_allowed: "Não permitido",
        classification_skip: "Pular",
        upload_checking_title: "Verificando documento",
        upload_checking: "Enviando e verificando o documento…",
        upload_failed_title: "Falha no envio",
        upload_retry: "Tentar de novo",
        classification_change: "Alterar nível",
        classification_upload: "Enviar",
        classification_cancel: "Não enviar",
        classification_cancel_all: "Cancelar tudo",
        source_confidentiality: "Confidencialidade original",
        source_confidentiality_replace: "Selecione a confidencialidade de substituição",
        source_confidentiality_replace_hint: "O nível de confidencialidade anterior não é mais válido. Escolha um nível aceito.",
        source_confidentiality_no_replacement: "Não há nível de substituição aceito para o nível de confidencialidade anterior.",
        source_personal_data: "Dados pessoais no original",
        final_confidentiality: "Confidencialidade após a revisão",
        final_personal_data: "Dados pessoais após a revisão",
        classification_dimension_confidentiality: "Confidencialidade",
        classification_dimension_personal_data: "Dados pessoais",
        classification_missing: "Não classificado",
        classification_unknown: "Nível desconhecido ({{id}})",
        classification_retired: "{{title}} (não é mais aceito)",
        classification_required: "Classificação obrigatória",
        classification_issue_removed: "Nível de classificação removido",
        classification_issue_retired: "Nível de classificação não é mais aceito",
        classification_issue_reranked: "Nível de classificação alterado",
        review_edit_text_label: "Texto para revisão",
        review_dirty_error: "A nova verificação falhou. Seu rascunho continua aqui.",
        review_busy_notice: "Outra operação está usando este documento. Seu rascunho foi preservado; tente de novo em instantes.",
        review_discard_title: "Descartar alterações?",
        review_discard_message:
            "Suas edições e decisões não serão salvas. O documento permanece na sua biblioteca de documentos com revisão pendente e ainda não pode ser usado nos chats.",
        review_leave_title: "Sair da revisão?",
        review_leave_confirm: "Sair",
        review_text_label: "Texto extraído do documento com ocorrências destacadas",
        review_findings: "Ocorrências ({{count}})",
        review_findings_progress: "{{reviewed}} de {{count}} revisadas",
        review_next_unreviewed: "Próxima ocorrência não revisada",
        review_previous_unreviewed: "Ocorrência anterior",
        review_occurrence: "Ocorrência {{number}}: {{category}}",
        review_decision_label: "Decisão para a ocorrência {{number}}: {{category}}",
        review_no_findings: "Nenhum conteúdo sensível encontrado.",
        review_confirm: "Disponibilizar",
        review_later: "Revisar depois",
        review_keep_reviewing: "Continuar revisando",
        review_discard_confirm: "Descartar",
        review_reload: "Recarregar versão atual",
        review_reloading: "Recarregando versão…",
        review_revision_conflict_notice: "O documento foi alterado nesse meio-tempo. Carregue a versão atual; seu rascunho será mantido.",
        review_conflict_draft_notice: "A versão atual foi carregada. Seu texto não salvo é mantido à parte.",
        review_reapply_edits: "Reaplicar meu rascunho",
        review_error: "A revisão falhou. Recarregue a versão atual para tentar de novo.",
        review_step_review: "Revisar e ocultar",
        review_subtitle_chars: "Revise o texto extraído e oculte o conteúdo sensível · {{count}} caracteres",
        review_subtitle_chars_edited: "Revise o texto extraído e oculte o conteúdo sensível · {{count}} caracteres · editado",
        review_tab_document: "Documento",
        review_tab_findings: "Ocorrências ({{count}})",
        review_search_placeholder: "Buscar e ocultar (ex.: nomes, endereços)…",
        review_search_matches_one: "{{count}} correspondência",
        review_search_matches_other: "{{count}} correspondências",
        review_search_position: "{{current}} / {{count}}",
        review_search_previous: "Correspondência anterior (↑)",
        review_search_next: "Próxima correspondência (↓)",
        review_search_step_announcement: "Correspondência {{current}} de {{count}}",
        review_search_redacted_last: "Última correspondência ocultada",
        review_search_redacted_remaining: "Correspondência ocultada, correspondência {{current}} de {{count}} ativa",
        review_search_redact_one: "Ocultar correspondência",
        review_search_redact_all: "Ocultar todas as {{count}}",
        review_search_redact_shortcut_hint: "Ocultar todas as correspondências (Ctrl+Enter) · Ocultar correspondência ativa (Enter)",
        review_search_clear: "Limpar busca",
        review_undo: "Desfazer",
        review_redo: "Refazer",
        review_redacted_counter: "{{count}} ocultados",
        review_redact_all_open: "Ocultar todas",
        review_accept_all_open: "Manter todas",
        review_reset_all_decisions: "Redefinir todas",
        review_redact_short: "Ocultar",
        review_accept_short: "Manter",
        review_redact_same: "Ocultar todas as {{count}}×",
        review_restore: "Restaurar",
        review_original_label: "Original:",
        review_redacted_label: "Ocultado:",
        review_redacted_chip: "Ocultado",
        review_redacted_chip_typed: "Ocultado: {{categories}}",
        review_selection_redact_all: "Ocultar todas as {{count}}×",
        review_manual_section: "Ocultado manualmente ({{count}})",
        review_sidebar_guidance:
            "A detecção automática não é infalível e não prova que todos os dados sensíveis foram removidos. Confira o texto você mesmo – ou reduza-o só às partes de que realmente precisa.",
        review_clean_guidance:
            "Percorra o texto rapidamente em busca de nomes, endereços ou números de referência. Você pode apagá-los direto ou selecioná-los e ocultá-los.",
        review_open_remaining_one: "{{count}} ocorrência em aberto",
        review_open_remaining_other: "{{count}} ocorrências em aberto",
        review_checking_changes: "Verificando alterações…",
        review_new_findings_notice: "Foi encontrado conteúdo sensível adicional durante a verificação. Revise-o, por favor.",
        review_mixed_decision: "misto",
        guardrails_finding: "{{count}}× {{category}}",
        guardrails_category_email: "endereço de e-mail",
        guardrails_category_phone: "número de telefone",
        guardrails_category_iban: "IBAN",
        guardrails_category_credit_card: "número de cartão de crédito",
        guardrails_category_tax_id: "identificação fiscal",
        guardrails_category_social_security_number: "número de previdência social",
        guardrails_category_id_document_number: "número de documento de identidade ou passaporte",
        guardrails_category_date_of_birth: "data de nascimento",
        guardrails_category_private_key: "chave privada",
        guardrails_category_access_token: "token de acesso",
        guardrails_category_jwt: "token de acesso ao sistema (JWT)",
        guardrails_category_connection_string: "dados de conexão com senha",
        guardrails_category_credential_assignment: "senha ou credenciais",
        guardrails_category_high_entropy_secret: "possível chave secreta",
        dismiss: "Fechar aviso",
        upload_error_full: "Número máximo de documentos atingido. Exclua um documento primeiro.",
        upload_error_too_large: "O arquivo é grande demais.",
        upload_error_unsupported: "O formato do arquivo não é aceito.",
        upload_error_no_text: "Nenhum texto legível encontrado.",
        upload_error_classification: "A classificação não é mais válida. Revise os níveis de proteção e tente de novo.",
        upload_error_disabled: "O processamento de documentos não está disponível.",
        upload_error_generic: "O envio falhou. Tente de novo.",
        upload_failed_named: "{{name}}: {{reason}}",
        legacy_title: "Documentos neste navegador",
        legacy_description: "Estes documentos existem só neste navegador. Transfira-os para continuar usando-os nos chats.",
        legacy_migrate: "Transferir",
        legacy_migrate_aria: "Transferir {{name}}",
        legacy_delete: "Excluir {{name}} deste navegador"
    },
    admin: {
        legal_review: {
            title: "Revisões jurídicas",
            subtitle: "Revise assistentes com possíveis casos de uso de alto risco.",
            pending: "Revisão pendente",
            version: "Versão {{version}}",
            reason_label: "Nota da decisão",
            reason_hint: "Registre de forma breve a base da sua decisão.",
            approve: "Aprovar",
            deactivate: "Desativar",
            empty: "Todos os assistentes foram revisados.",
            load_failed: "Não foi possível carregar a fila de revisão.",
            update_failed: "Não foi possível salvar a decisão da revisão.",
            conflict: "O assistente foi alterado nesse meio-tempo. A fila foi atualizada."
        },
        assistants: {
            title: "Todos os assistentes",
            subtitle: "Revise os assistentes, o status, o acesso e a configuração atual.",
            filters: "Filtrar assistentes",
            search_placeholder: "Buscar assistentes por título ou descrição",
            all_states: "Todos os estados",
            state_active: "Ativo",
            state_pending: "Revisão jurídica pendente",
            state_inactive: "Inativo",
            all_compliance: "Todos os resultados de conformidade",
            compliance_passed: "Verificação aprovada",
            compliance_high_risk: "Alto risco detectado",
            compliance_error: "Falha na verificação",
            compliance_not_checked: "Não verificado",
            all_access: "Todos os tipos de acesso",
            access_private: "Privado",
            access_public: "Público",
            access_hierarchical: "Compartilhado na hierarquia",
            department_label: "Departamento",
            department_hint: "Inclui assistentes atribuídos a este departamento e às unidades superiores.",
            department_placeholder: "Por exemplo, ITM",
            sort_by: "Ordenar por",
            sort_order: "Ordem",
            sort_updated: "Última atualização",
            sort_title: "Nome",
            sort_subscriptions: "Assinaturas",
            sort_desc: "Decrescente",
            sort_asc: "Crescente",
            clear_filters: "Limpar filtros",
            load_failed: "Não foi possível carregar a lista de assistentes.",
            empty: "Nenhum assistente corresponde aos filtros atuais.",
            results: "Assistentes",
            no_description: "Nenhuma descrição informada.",
            version: "Versão {{version}}",
            updated: "Atualizado em {{date}}",
            subscribers: "{{count}} assinaturas",
            unknown_owner: "Proprietário desconhecido",
            hierarchy: "Compartilhado com",
            open_legal_review: "Abrir revisão jurídica",
            load_more: "Carregar mais assistentes",
            featured: "Em destaque",
            remove_featured: "Remover destaque",
            mark_featured: "Marcar como destaque",
            manage_owners: "Gerenciar proprietários",
            deactivate: "Desativar",
            reactivate: "Reativar",
            deactivate_title: "Desativar assistente",
            reactivate_title: "Reativar assistente",
            deactivate_message: "“{{name}}” não estará mais disponível para ninguém nos chats. Os chats, as assinaturas e a configuração permanecem.",
            reactivate_message: "“{{name}}” voltará a ficar disponível conforme as configurações de compartilhamento após a reativação.",
            state_reason_label: "Motivo",
            state_reason_hint: "O motivo fica registrado no histórico de atividades e é visível só para administradores.",
            state_reason_required: "Informe um motivo.",
            state_update_failed: "Não foi possível alterar o status.",
            state_update_conflict: "O assistente foi alterado nesse meio-tempo. A lista foi atualizada.",
            owner_hint: "Adicione ou remova IDs de usuário dos proprietários. É necessário pelo menos um proprietário.",
            owner_id: "ID de usuário do proprietário",
            owner_id_hint: "Informe um ID de usuário e adicione-o à lista de proprietários.",
            add_owner: "Adicionar",
            remove_owner: "Remover",
            owner_required: "É necessário pelo menos um proprietário.",
            owner_directory_unavailable: "Detalhes LDAP indisponíveis",
            owners_update_failed: "Não foi possível atualizar os proprietários.",
            audit_history: "Histórico de atividades",
            audit_actions: {
                created: "Criado",
                version_created: "Versão criada",
                owners_updated: "Proprietários atualizados",
                admin_tags_updated: "Etiquetas de administrador atualizadas",
                duplicated: "Duplicado",
                state_updated: "Estado atualizado"
            }
        },
        mcp_tools: {
            nav: "Ferramentas MCP",
            title: "Gerenciar ferramentas MCP",
            source: "Grupo",
            source_id: "ID da origem: {{id}}",
            no_sources: "Nenhum servidor MCP está configurado.",
            load_failed: "Não foi possível carregar o inventário de ferramentas MCP.",
            reload: "Recarregar inventário",
            unavailable:
                "A descoberta de ferramentas não está disponível neste servidor. A seleção salva é exibida só para leitura; o salvamento está desativado.",
            empty: "A descoberta foi concluída, mas nenhuma ferramenta foi encontrada. Você pode salvar uma lista de permissão vazia.",
            no_policy:
                "Isso salva pela primeira vez uma seleção fixa para este servidor. Ferramentas adicionadas depois permanecem bloqueadas até você permiti-las.",
            deployment_restricted: "Bloqueado pela configuração",
            deployment_restricted_saved: "Salvo, mas bloqueado pela configuração",
            unavailable_saved: "Salvo, mas não encontrado",
            remove: "Remover {{name}}",
            slash_read_only: "IDs de origem com barras são somente leitura por causa de uma limitação já existente no roteamento do backend.",
            validation_failed: "A lista de permissão foi recusada. Confira os nomes das ferramentas; suas alterações foram preservadas.",
            write_unknown: "O salvamento falhou; não se sabe se a lista de permissão foi salva. Recarregue o inventário antes de tentar salvar de novo.",
            saved_refresh_failed: "A lista de permissão foi salva, mas o inventário não pôde ser atualizado. Recarregue-o antes de salvar de novo.",
            reconciled: "A seleção salva é diferente da sua. A seleção recarregada é a que vale; as outras alterações não foram sobrescritas automaticamente.",
            reapply: "Usar minha seleção como rascunho",
            use_server: "Usar a seleção recarregada",
            source_missing: "O servidor não está mais configurado. Recarregue o inventário; o salvamento não está disponível.",
            subtitle: "Escolha quais ferramentas os assistentes podem usar.",
            all_tools: "Todas as ferramentas",
            allowed_count: "{{allowed}} de {{total}} permitidas",
            description: "Descrição de {{name}}",
            last_changed: "Última alteração: {{date}}",
            changes: "Recém-permitidas: {{allowed}}, não mais permitidas: {{blocked}}",
            no_changes: "Nenhuma alteração",
            no_fixed_list: "Ainda não há seleção fixa salva",
            discard: "Descartar",
            confirm_title: "Salvar seleção?",
            newly_allowed: "Recém-permitidas",
            no_longer_allowed: "Não mais permitidas"
        }
    },
    components: {
        table_renderer: {
            download_csv: "Baixar como CSV",
            table_aria_label: "Tabela de dados"
        },
        assistant_chat: {
            actions: "Ações",
            load_assistant_failed: "Não foi possível carregar o assistente",
            assistant_not_found: "O assistente não foi encontrado",
            load_assistant_failed_message: "Ocorreu um erro ao carregar o assistente",
            load_chat_failed: "Não foi possível carregar a conversa",
            load_chat_failed_message: "Ocorreu um erro ao carregar o histórico da conversa",
            delete_assistant_success: "O assistente foi excluído",
            delete_assistant_success_message: "O assistente '{{title}}' foi excluído com sucesso",
            delete_assistant_failed: "Não foi possível excluir o assistente",
            delete_assistant_failed_message: "Ocorreu um erro ao excluir o assistente",
            update_assistant_success: "O assistente foi atualizado",
            update_assistant_success_message: "O assistente '{{title}}' foi atualizado com sucesso",
            update_assistant_failed: "Não foi possível atualizar o assistente",
            update_assistant_failed_message: "Ocorreu um erro ao atualizar o assistente",
            default_model_unavailable: "Modelo padrão indisponível",
            default_model_unavailable_message: "O modelo padrão configurado '{{modelName}}' não está mais disponível. Selecione outro modelo."
        },
        assistant_stats: {
            title: "Estatísticas do assistente",
            visibility_label: "Visibilidade:",
            visibility_visible: "Visível",
            visibility_invisible: "Invisível",
            publication_label: "Publicação:",
            publication_public: "Público",
            publication_departments: "Visível para {{count}} departamentos",
            subscriptions_label: "Assinaturas:",
            version_label: "Versão:"
        },
        not_subscribed_dialog: {
            subscribe_title: "Assinar o assistente",
            subscribe_message: "Você ainda não assinou o assistente '{{assistantTitle}}'. Deseja assinar agora?",
            subscribe_info: "Ao assinar, você passa a ter acesso a todos os recursos deste assistente.",
            subscribe_button: "Assinar",
            subscribe_success: "Assinatura realizada com sucesso",
            subscribe_success_message: "Você assinou com sucesso o assistente '{{assistantTitle}}'",
            no_access_title: "Sem acesso",
            no_access_message: "Você não tem acesso ao assistente '{{assistantTitle}}'.",
            no_access_info: "Entre em contato com quem criou o assistente para obter acesso."
        },
        department_dropdown: {
            placeholder: "Buscar departamento...",
            no_matches: "Nenhum resultado",
            own_department_label: "(Seu departamento)",
            load_error: "Não foi possível carregar o diretório",
            collapse: "Recolher",
            expand: "Expandir",
            me: "Eu",
            loading: "Carregando...",
            loading_short: "...",
            clear_all: "Limpar tudo",
            remove_department: "Remover departamento {{name}}"
        },
        terms_of_use: {
            label: "Termos de uso",
            acceptance_required: "Termos de uso (é necessário aceitar)",
            accept: "Aceitar"
        },
        versioninfo: {
            label: "Versão",
            details: "Detalhes da versão",
            whats_new: "O que há de novo?"
        },
        feedback: {
            aria_label: "Enviar comentários por e-mail",
            label: "Comentários"
        },
        faqbutton: {
            label: "Perguntas frequentes",
            aria_label: "Abrir perguntas frequentes"
        },
        incident_report_button: {
            label: "Relatar incidente",
            aria_label: "Relatar um incidente"
        },
        feature_request_button: {
            label: "Sugerir recurso",
            aria_label: "Sugerir recurso"
        },
        theme_selector: {
            label: "Aparência",
            light: "Claro",
            dark: "Escuro",
            system: "Sistema"
        },
        sumlength: {
            sentences: "Duas frases",
            bullets: "Cinco tópicos",
            quarter: "1/4 do tamanho"
        },
        answererror: {
            retry: "Tentar de novo"
        },
        answer: {
            regenerate: "Gerar resposta novamente",
            copy: "Copiar resposta",
            unformat: "Resposta sem formatação"
        },
        mindmap: {
            download: "Baixar",
            reset: "Redefinir visualização",
            source: "Visualização da fonte",
            mindmap: "Visualização do mapa mental",
            exitFullscreen: "Sair da tela cheia",
            fullscreen: "Tela cheia",
            loading: "Carregando mapa mental...",
            errors: {
                insufficientContent: "Não há conteúdo suficiente para um mapa mental",
                transformationError: "Não foi possível criar o mapa mental"
            }
        },
        mermaid: {
            download: "Baixar diagrama",
            render: "Desenhar diagrama...",
            error: "Infelizmente, o diagrama não pode ser exibido porque contém erros.",
            zoomIn: "Ampliar",
            zoomOut: "Reduzir",
            resetZoom: "Redefinir zoom",
            panHint: "Arraste para mover • Ctrl+rolagem para ampliar • Clique duas vezes para redefinir",
            zoomHint: "Ctrl+rolagem para ampliar • Clique duas vezes para ajustar"
        },
        drawio: {
            download: "Baixar diagrama",
            render: "Desenhar diagrama...",
            error: "Infelizmente, o diagrama draw.io não pode ser exibido porque contém erros.",
            charactersWritten: "Caracteres escritos"
        },
        sumanswer: {
            header: "Entidades/aspectos únicos:",
            alternative: "Resumo ",
            copy: "Copiar resumo"
        },
        questioninput: {
            tokensused: "Tokens usados",
            limit: ". As entradas anteriores não são consideradas na geração!",
            errorhint: "O MUCGPT pode cometer erros. Confira as informações importantes.",
            high_risk_hint: "O uso para <tutorial>finalidades de alto risco</tutorial> segundo a Lei da IA da União Europeia não é permitido.",
            toolsselectorbutton_tooltip: "Selecionar ferramentas",
            tool_header: "Escolher ferramentas adicionais:",
            send_question: "Enviar pergunta",
            tools: "Ferramentas",
            active_tools: "Ferramentas ativas: {{tools}}",
            assistant_tools_section: "Fornecidas pelo assistente",
            optional_tools_section: "Ferramentas adicionais"
        },
        microphonebutton: {
            record: "Iniciar entrada por voz",
            stop: "Parar gravação",
            transcribing: "Transcrevendo...",
            loading_model: "Carregando modelo..."
        },
        transcription: {
            beta: "Beta",
            setup_tooltip: "Baixar o modelo de voz",
            download: "Baixar modelo",
            retry: "Tentar de novo",
            redownload: "Baixar novamente",
            cancel_download: "Cancelar o download",
            downloading: "O modelo está sendo baixado ({{progress}} %{{mb}})",
            loading: "Carregando modelo de voz …",
            load_timeout: "Não foi possível carregar o modelo de voz (tempo esgotado).",
            not_downloaded_hint: "Funciona localmente no seu navegador · é necessário baixar uma vez",
            unverified: "O modelo de voz já está presente, mas não pôde ser carregado. O cache pode estar corrompido.",
            webgpu_only_error: "Este modelo exige WebGPU, que não está disponível no seu navegador.",
            language_unsupported: "O idioma selecionado não é suportado por este modelo de voz.",
            size_hint: "Tamanho: {{size}}",
            delete_model: "Excluir modelo"
        },
        suminput: {
            tokensused: "Tokens usados",
            limit: ". As entradas anteriores não são consideradas na geração!",
            removedocument: "Excluir documento"
        },
        assistantsettingsdrawer: {
            expand: "Expandir visualização",
            collapse: "Recolher visualização",
            delete: "Excluir assistente",
            edit: "Editar assistente",
            finish_edit: "Concluir edição",
            show_configurations: "Mostrar configurações",
            close_configurations: "Fechar configurações",
            "unpublish-button": "Cancelar publicação",
            "remove-assistant": "Remover assistente",
            publish: "Publicar",
            unpublish: "Cancelar publicação",
            export: "Exportar",
            export_failed: "Não foi possível exportar o assistente",
            deleted_warning: "Este assistente foi excluído da comunidade e não está mais disponível."
        },
        answericon: {
            label: "Mensagem do MUCGPT"
        },
        usericon: {
            label: "Sua mensagem"
        },
        example: {
            label: "Exemplo"
        },
        deleteMessage: {
            label: "Retirar mensagem"
        },
        user_message: {
            show_more: "Mostrar mais",
            show_less: "Mostrar menos"
        },
        follow_up_action: {
            name: "Respostas recomendadas"
        },
        history: {
            history: "Histórico",
            recents_label: "Conversas recentes",
            newchat: "Digite um novo nome para a conversa:",
            options: "Opções da conversa",
            rename: "Renomear conversa",
            delete: "Excluir conversa",
            delete_confirm_title: 'Excluir a conversa "{{name}}"?',
            delete_confirm_message: "Todo o histórico da conversa será excluído de forma permanente. Esta ação não pode ser desfeita.",
            delete_success_title: "Conversa excluída",
            delete_success_message: '"{{name}}" foi excluída.',
            delete_chats_success_title: "Conversas excluídas",
            delete_chats_success_message: "As conversas do assistente foram excluídas.",
            delete_failed_title: "Não foi possível excluir a conversa",
            delete_failed_message: '"{{name}}" não pôde ser excluída. Tente novamente.',
            rename_failed_title: "Não foi possível renomear a conversa",
            rename_failed_message: "Não foi possível renomear a conversa. Tente novamente.",
            favorite_failed_title: "Não foi possível atualizar a conversa",
            favorite_failed_message: "Não foi possível salvar a configuração de fixação. Tente novamente.",
            pin_chat: "Fixar conversa",
            unpin_chat: "Desafixar conversa",
            loading: "Carregando histórico",
            empty: "Ainda não há conversas",
            empty_assistant: "Não há conversas com este assistente",
            all_chats: "Todas",
            current_assistant: "Este assistente",
            unnamed_chat: "Conversa sem nome",
            show_history: "Mostrar histórico"
        },
        add_assistant_button: {
            add_assistant: "Criar novo"
        },
        import_assistant: {
            import: "Importar",
            import_error: "Falha na importação",
            import_failed: "Não foi possível importar o arquivo",
            unsupported_filename:
                "Somente arquivos com exatamente uma extensão .json podem ser importados. Arquivos como assistant.exe.json não são permitidos.",
            malformed_json: "O arquivo não contém JSON válido. Exporte o assistente novamente e tente de novo.",
            invalid_structure: "O arquivo JSON é válido, mas não é uma exportação de assistente compatível. Faltam dados obrigatórios ou o formato é inválido.",
            import_invalid_format: "Formato de arquivo inválido. O arquivo deve conter um título e um prompt de sistema.",
            draft_exists_title: "Substituir o rascunho existente?",
            draft_exists_message: "Você já tem um rascunho de assistente não salvo. A importação substituirá esse rascunho.",
            draft_exists_overwrite: "Substituir",
            draft_exists_open: "Abrir rascunho existente"
        },
        assistant_preview: {
            title: "Conversa de pré-visualização",
            welcome: "Teste seu assistente aqui. Esta conversa não é salva.",
            reset: "Limpar conversa",
            resize: "Ajustar largura da pré-visualização",
            hide: "Ocultar pré-visualização",
            show: "Mostrar pré-visualização"
        },
        assistant_editor: {
            create_title: "Criar assistente",
            edit_title: "Editar assistente",
            page_helper_create:
                "Crie um assistente para um caso de uso claro. Defina o que ele deve fazer, como deve se comportar e quais ferramentas pode usar.",
            page_helper_edit: "Edite a tarefa, o comportamento e as ferramentas deste assistente. As alterações valem para as próximas conversas.",
            builder_main_label: "Configurar assistente",
            action_status_required_open: "Campos obrigatórios em aberto",
            action_status_ready_create: "Pronto para criar",
            action_status_ready_save: "Pronto para salvar",
            action_status_read_only: "Somente leitura",
            pending_review_notice:
                "Este assistente está passando por uma análise jurídica de acordo com a Lei da IA da União Europeia. Quem o criou pode continuar editando, mas ele não pode ser usado em conversas até a análise ser concluída.",
            inactive_notice: "Este assistente foi desativado por administradores e está indisponível para conversas no momento.",
            subtitle_mode_select: "Escolha como você quer começar",
            create_manually: "Criar manualmente",
            create_manually_description: "Comece do zero. Defina você mesmo as ferramentas, o comportamento e os prompts.",
            create_manually_hint: "Para ter controle total desde o início",
            generate_with_mucgpt: "Gerar com o MUCGPT",
            generate_with_mucgpt_description: "Descreva o que você precisa e deixe o MUCGPT gerar a configuração.",
            generate_with_mucgpt_hint: "Para um primeiro rascunho rápido",
            recommended: "Recomendado",
            subtitle_ai_input: "Descreva seu assistente e crie um primeiro rascunho",
            ai_input_label: "O que o seu assistente deve fazer?",
            ai_input_placeholder: "Por exemplo: o assistente traduz o texto informado para o inglês.",
            try_example: "EXPERIMENTE UM EXEMPLO:",
            generate_button: "Gerar assistente",
            generating: "Gerando...",
            description_required: "Informe uma descrição para que o MUCGPT possa gerar o assistente",
            example_one: "Exemplo 1: Tradutor",
            example_two: "Exemplo 2: E-mail",
            example_three: "Exemplo 3: Sinônimos",
            create_example_one: "Tradutor de inglês: o assistente traduz o texto informado para o inglês.",
            create_example_two: "O assistente é um servidor da Cidade de Munique e responde de forma educada e personalizada aos e-mails recebidos.",
            create_example_three: "O assistente cria dez reformulações ou sinônimos diferentes para a palavra ou frase informada.",
            title: "Título",
            title_placeholder: "Por exemplo: Tradutor de inglês",
            description: "Descrição",
            description_placeholder: "Por exemplo: o assistente traduz o texto informado para o inglês.",
            info_link: "Link com mais informações",
            info_link_placeholder: "https://wiki.example.com/my-assistant",
            info_link_description: "Página externa com mais informações sobre este assistente, por exemplo um wiki da equipe ou um manual.",
            info_link_invalid: "Informe uma URL https válida.",
            default_assistant_title: "Assistente",
            default_assistant_description: "Assistente",
            system_prompt: "Prompt de sistema",
            system_prompt_description: "A instrução básica do assistente. Ela define o papel, as tarefas e as regras de comportamento nas respostas.",
            system_prompt_locked_during_check: "O prompt de sistema fica bloqueado enquanto a verificação está em andamento.",
            prompt_placeholder:
                "Você é um assistente de e-mail.\n\nTarefa:\nEscreva rascunhos curtos e educados.\n\nRegras:\n- Use linguagem formal (você).\n- Seja conciso.",
            section_basic: "Informações básicas",
            section_instructions: "Instruções",
            section_behaviour: "Modelo e geração",
            section_tools: "Ferramentas",
            section_conversation_options: "Opções da conversa",
            section_access: "Acesso e visibilidade",
            section_review: "Cumprimento da proibição de alto risco",
            review_confirmation_label: "Confirmo que este assistente não se destina a uma finalidade de alto risco que não é permitida no MUCGPT.",
            review_required_hint: "Esta confirmação é necessária para criar ou salvar o assistente.",
            review_intro_description:
                "Sistemas de IA de alto risco não são proibidos pela Lei da Inteligência Artificial da União Europeia, mas são rigorosamente regulamentados. O MUCGPT não consegue cumprir as obrigações legais correspondentes. Por isso, os {{termsLink}} do MUCGPT não permitem usar o MUCGPT para finalidades de alto risco.",
            review_terms_link: "termos de uso",
            review_intro_description_2:
                "Essa proibição vale para finalidades que fazem com que sistemas de IA sejam classificados como sistemas de IA de alto risco segundo a Lei da IA. Entre outros casos, a Lei da IA classifica como de alto risco os sistemas de IA destinados a uma das finalidades listadas no Anexo III e que representem risco significativo de dano à saúde, à segurança ou aos direitos fundamentais de pessoas físicas. As finalidades listadas no Anexo III incluem áreas como educação, emprego, serviços públicos e migração.",
            review_check_title: "Verificar instruções",
            review_check_description: "Verifique o prompt de sistema do assistente em busca de indícios de possíveis finalidades de alto risco.",
            review_check_learn_more: "Saiba mais sobre finalidades de alto risco",
            review_check_supplement:
                "A verificação é apenas uma primeira orientação aproximada e não substitui uma análise jurídica feita por uma pessoa. Em caso de dúvida, fale com o setor jurídico responsável pela sua área ou deixe de enviar o prompt ou de criar o assistente.",
            review_check_start: "Iniciar verificação",
            review_check_recheck: "Verificar novamente",
            review_check_running: "Verificação em andamento...",
            review_result_passed_title: "Todas as verificações foram aprovadas",
            review_result_passed_description:
                "Não foram encontrados indícios de finalidade de alto risco. A verificação serve apenas como orientação. Confirme abaixo que o assistente não será usado para nenhuma finalidade de alto risco não permitida.",
            review_result_warning_title: "Indício de possível finalidade de alto risco.",
            review_result_warning_guidance:
                "Revise o prompt de sistema e altere-o se necessário, para que nenhuma finalidade de alto risco não permitida seja buscada.",
            review_result_error_title: "A verificação falhou",
            review_result_error_description:
                "Não foi possível realizar a verificação. O salvamento fica bloqueado até haver uma nova verificação bem-sucedida.",
            review_result_outdated_title: "O resultado não está mais atualizado",
            review_result_outdated_description:
                "O prompt de sistema foi alterado depois desta verificação. Os achados se referem à versão anterior. Execute a verificação novamente para obter um resultado atualizado.",
            review_confirmation_label_high_risk:
                "Revisei os achados e confirmo que este assistente não se destina a uma finalidade de alto risco que não é permitida no MUCGPT.",
            review_category_migration_asylum_border: "Migração, asilo e controle de fronteiras",
            review_category_public_services_access: "Acesso a serviços públicos",
            review_category_hr_employment: "Emprego e pessoal",
            review_category_education: "Educação e formação profissional",
            creativity: "Estilo de resposta",
            creativity_placeholder: "Selecione um estilo de resposta...",
            creativity_low: "Preciso",
            creativity_medium: "Equilibrado",
            creativity_high: "Criativo",
            creativity_description: "Controla o quanto o assistente formula as respostas com liberdade e desenvolve sugestões.",
            creativity_low_description: "Preciso: as respostas ficam próximas da tarefa e evitam variações desnecessárias.",
            creativity_medium_description: "Equilibrado: um bom equilíbrio entre respostas confiáveis e formulação flexível.",
            creativity_high_description:
                "Criativo: mais espaço para ideias, formulações alternativas e sugestões menos óbvias, mas pode seguir as instruções com menos rigor.",
            default_model: "Modelo fixo",
            default_model_description: "Este modelo é usado em todas as conversas. Os usuários não podem escolher outro modelo.",
            default_model_placeholder: "Selecione um modelo...",
            no_default_model: "Selecionável na conversa",
            no_default_model_description:
                "Os usuários podem escolher livremente entre todos os modelos disponíveis no momento na conversa. A escolha não fica limitada a um único modelo.",
            departments: "Departamentos",
            departments_info:
                "Estes são os departamentos que têm acesso ao assistente. Todos os departamentos da hierarquia abaixo dos departamentos selecionados também têm acesso.",
            follow_up_actions: "Ações de acompanhamento",
            follow_up_actions_description: "Ações oferecidas depois de uma resposta como próximo passo.",
            follow_up_action_label_placeholder: "ex.: Deixe mais curto",
            follow_up_action_display_text: "Texto exibido",
            follow_up_action_prompt: "Prompt",
            follow_up_action_untitled: "Nova ação de acompanhamento",
            finish_follow_up_action_edit: "Concluído",
            follow_up_action_text_placeholder: "ex.: Reescreva a última resposta de forma mais concisa e mantenha os pontos principais.",
            add_follow_up_action: "Adicionar",
            follow_up_actions_empty_title: "Nenhuma ação de acompanhamento",
            follow_up_actions_empty_description: "Adicione ações oferecidas depois de uma resposta, como encurtar ou simplificar.",
            starter_prompts: "Prompts iniciais",
            starter_prompts_description: "Tarefas típicas mostradas quando os usuários abrem o assistente.",
            starter_prompt_display_text: "Texto exibido",
            starter_prompt_prompt: "Prompt",
            starter_prompt_untitled: "Novo prompt inicial",
            finish_starter_prompt_edit: "Concluído",
            starter_prompt_text_placeholder: "ex.: Redija um e-mail para um cidadão",
            starter_prompt_value_placeholder:
                "ex.: Redija um e-mail cordial e fácil de entender para uma cidadã que pergunta sobre o andamento do pedido dela. Explique que a análise ainda está em andamento, não mencione prazos específicos e ofereça a opção de enviar os documentos que faltam.",
            add_starter_prompt: "Adicionar",
            starter_prompts_empty_title: "Nenhum prompt inicial",
            starter_prompts_empty_description: "Adicione tarefas típicas para que os usuários iniciem a conversa mais rápido.",
            drag_to_reorder: "Arraste para reordenar",
            dnd_aria_label: "Reordenar o item {{position}} de {{total}}",
            move_up: "Mover para cima",
            move_down: "Mover para baixo",
            remove: "Remover",
            save: "Salvar",
            saved_successfully: "Salvo com sucesso!",
            assistant_saved_description: "O assistente {{assistantName}} foi salvo com sucesso.",
            assistant_saved_success: "Assistente salvo com sucesso!",
            assistant_saved_message: 'Seu assistente "{{title}}" foi criado e salvo.',
            assistant_creation_failed: "Não foi possível criar o assistente",
            save_config_failed: "Falha ao salvar a configuração do assistente",
            assistant_save_failed: "Falha ao salvar o assistente",
            compliance_not_persisted_title: "Assistente salvo, resultado de conformidade não salvo",
            compliance_not_persisted_message:
                "O resultado mais recente da verificação de conformidade não pôde ser confirmado pelo servidor e não foi gravado. O assistente foi salvo com sucesso.",
            compliance_verification_failed_actionable:
                "A verificação de conformidade não pôde ser confirmada pelo servidor. Execute a verificação novamente e salve somente depois de uma verificação bem-sucedida. Se o problema continuar, fale com um administrador.",
            assistant_generated_success: "Assistente gerado com sucesso!",
            assistant_generated_message: "A configuração do seu assistente foi gerada. Agora você pode revisar e personalizar.",
            assistant_generation_failed: "Falha ao gerar a configuração do assistente",
            discard_title: "Descartar alterações?",
            discard_message: "Suas alterações não salvas serão perdidas.",
            discard_confirm_label: "Descartar",
            discard_cancel_label: "Continuar editando"
        },
        expandable_textarea: {
            default_title: "Editar"
        },
        publish_assistant_dialog: {
            title: "Publicar assistente",
            version: "Versão",
            assistant_info_title: "Assistente sem nome",
            assistant_info_description: "Nenhuma descrição disponível",
            important_info_title: "Informações importantes",
            important_info_items: {
                item1: "O assistente será disponibilizado de acordo com a sua seleção",
                item2: "Assistentes publicados podem ser usados por usuários autorizados",
                item3: "A publicação pode ser alterada ou retirada depois"
            },
            publication_options_title: "Opções de publicação",
            visibility_public: "Visível publicamente",
            visibility_private: "Privado (somente por link)",
            visibility_public_description: "O assistente aparece na lista pública de assistentes",
            visibility_private_description: "O assistente só pode ser acessado pelo link direto",
            direct_link_label: "Link direto do assistente:",
            copy_link_tooltip: "Copiar link para a área de transferência",
            copy_link_aria: "Copiar link",
            departments_title: "Publicar para departamentos",
            departments_description: "Selecione os departamentos para os quais o assistente deve estar disponível:",
            no_departments_selected: "Nenhum departamento selecionado — a publicação será impedida até que pelo menos um departamento seja escolhido.",
            cancel: "Cancelar",
            confirm: "Confirmar",
            publishing: "Publicando...",
            done: "Concluído",
            publish_assistant_success: "Assistente publicado com sucesso",
            publish_assistant_success_message: "O assistente '{{title}}' foi publicado com sucesso"
        },
        search_assistant_button: {
            search_assistants: "Buscar assistentes"
        },
        community_assistants: {
            title: "Assistentes da comunidade",
            about: "Sobre",
            search: "Busque assistentes por título ou descrição.",
            filter_by_tag: "Filtrar por etiqueta",
            filter_all: "Comunidade",
            filter_yours: "Seus",
            filter_subscribed: "Assinados",
            my_assistants: "Meus assistentes",
            discover_community: "Explorar a comunidade",
            filter_my_all: "Todos",
            filter_created_short: "Criados",
            metadata_you: "Você",
            pending_review_badge: "Pendente",
            inactive_badge: "Inativo",
            featured_badge: "Em destaque",
            pending_review_title: "Análise jurídica pendente",
            pending_review_hint: "Este assistente fica indisponível para conversa até a análise jurídica ser concluída.",
            inactive_title: "Assistente inativo",
            inactive_hint: "Este assistente está indisponível para conversa no momento.",
            owner_details: "Proprietários",
            private_label: "Privado",
            show_details: "Mostrar detalhes",
            show_more_personal_assistants: "Mostrar mais assistentes pessoais",
            empty_search_title: "Nenhum assistente correspondente encontrado",
            empty_search_description: "Confira o termo de busca ou redefina a busca.",
            empty_search_reset: "Redefinir busca",
            empty_my_title: "Sua biblioteca está vazia",
            empty_my_description: "Crie um assistente para tarefas que se repetem com frequência.",
            empty_community_title: "Ainda não há assistentes da comunidade",
            empty_community_description: "Os assistentes publicados aparecem aqui assim que são compartilhados com a organização.",
            empty_create_own: "Criar seu próprio assistente",
            system_prompt_copy: "Copiar prompt de sistema",
            system_prompt_copied: "Copiado",
            show_more: "Mostrar mais",
            show_more_count_one: "Mostrar mais {{count}}",
            show_more_count_other: "Mostrar mais {{count}}",
            show_less: "Mostrar menos",
            section_in_chat: "Na conversa",
            section_configuration: "Configuração",
            section_about: "Sobre este assistente",
            visibility: "Visibilidade",
            share_link_copy: "Copiar link para compartilhar",
            share_link_copied: "Link copiado",
            share_link_copy_failed: "Não foi possível copiar o link",
            created_by: "Criado por",
            subscribers: "Assinantes",
            responsible: "Responsáveis",
            version: "Versão",
            last_updated: "Última alteração",
            sort_by: "Ordenar por",
            sort_title: "Nome",
            sort_last_used: "Último uso",
            sort_updated: "Última atualização",
            sort_subscriptions: "Assinaturas",
            sort_popular: "Mais populares",
            sort_by_tooltip: "Alterar a ordenação dos assistentes",
            save: "Salvar assistente",
            departments: "Departamentos autorizados",
            departments_description: "Este assistente está autorizado para as seguintes unidades organizacionais:",
            department_single: "Departamento",
            departments_plural: "Departamentos",
            public_access: "Público",
            description: "Descrição",
            tools: "Ferramentas",
            tool_single: "Ferramenta",
            tools_plural: "Ferramentas",
            no_assistants_found: "Nenhum assistente encontrado com os seus critérios.",
            back_to_search: "Voltar à busca",
            already_saved: "Já salvo",
            assistant_already_saved: "O assistente já está salvo!",
            subscribe_success_title: "Assistente {{title}} assinado com sucesso",
            subscribe_success_message: "Você assinou o assistente com sucesso.",
            subscribe_failed_title: "Erro ao assinar {{title}}",
            subscribe_failed_default: "Ocorreu um erro ao assinar o assistente. Tente novamente.",
            times_subscribed: "vezes assinado",
            owned_assistant: "Assistente próprio",
            subscribed_assistant: "Assinado",
            unsubscribe: "Cancelar inscrição",
            unsubscribe_confirm_title: 'Cancelar a inscrição em "{{title}}"?',
            unsubscribe_confirm_message:
                "Você pode manter as conversas com este assistente ou excluí-las junto com a inscrição. Conversas excluídas não podem ser restauradas.",
            unsubscribe_and_delete_chats_action: "Cancelar inscrição e excluir conversas",
            unsubscribe_success_title: "Inscrição cancelada",
            unsubscribe_success_message: 'A inscrição em "{{title}}" foi cancelada.',
            unsubscribe_delete_chats_success_message: 'A inscrição em "{{title}}" foi cancelada e as conversas foram excluídas.',
            unsubscribe_failed_title: "Não foi possível cancelar a inscrição",
            unsubscribe_failed_message: "Ocorreu um erro ao cancelar a inscrição.",
            unsubscribe_delete_chats_failed_title: "Não foi possível excluir as conversas",
            unsubscribe_delete_chats_failed_message:
                'A inscrição foi cancelada. Você ainda encontra as conversas na barra lateral em "Conversas recentes" e pode excluí-las lá.',
            unsubscribed_state_title: "Assistente sem inscrição",
            unsubscribed_state_hint:
                "O histórico da sua conversa foi preservado e ainda pode ser consultado. Assine o assistente novamente para continuar usando.",
            revoked_state_title: "Você não tem mais acesso a este assistente",
            revoked_state_hint:
                "O assistente ainda existe, mas você não tem mais acesso a ele. O histórico da sua conversa foi preservado e ainda pode ser consultado.",
            orphaned_chats_heading: "Assistentes que não estão mais disponíveis",
            orphaned_deleted_title: "Assistente excluído",
            orphaned_deleted_description: "O assistente não existe mais. O histórico da conversa foi preservado e ainda pode ser consultado.",
            orphaned_unsubscribed_description: "O assistente não está mais assinado. Assine novamente para continuar trabalhando com ele.",
            orphaned_revoked_description: "Você não tem mais acesso a este assistente. O histórico da sua conversa foi preservado.",
            revoked_badge: "Sem acesso",
            leftover_chats_cleanup_confirm_title: "Excluir conversas?",
            leftover_chats_cleanup_confirm_message:
                "Todas as conversas restantes deste assistente serão excluídas de forma permanente. Esta ação não pode ser desfeita.",
            leftover_chats_cleanup_confirm_action: "Excluir conversas",
            assistant_delete_chats_choice_message:
                "Você pode manter as conversas com este assistente ou excluí-las junto com ele. Esta ação não pode ser desfeita.",
            assistant_delete_confirm_title: 'Excluir o assistente "{{title}}"?',
            delete_assistant_action: "Excluir assistente",
            delete_assistant_and_chats_action: "Excluir assistente e conversas",
            delete_chats_action: "Excluir as conversas dele",
            more_options: "Mais opções",
            local_badge: "Local",
            local_state_title: "Este assistente local está descontinuado",
            discovery_local_hint:
                "Este assistente está salvo apenas localmente no seu navegador e será perdido se você trocar de dispositivo. Salve-o agora para que continue disponível.",
            local_chat_warning:
                "Este assistente está salvo apenas localmente no seu navegador e será perdido se você trocar de dispositivo. Salve-o agora para que continue disponível.",
            local_state_publish_action: "Salvar",
            local_migration_confirm_title: 'Salvar o assistente "{{title}}"?',
            local_migration_confirm_message:
                "Este assistente está armazenado apenas neste navegador no momento. Ao salvar, ele fica armazenado de forma privada na sua conta para não se perder. Depois, você pode compartilhá-lo nas configurações.",
            local_migration_confirm_action: "Salvar",
            local_migration_success_title: "Assistente salvo",
            local_migration_success_message: 'O assistente "{{title}}" foi salvo.',
            local_migration_failed_title: "Não foi possível salvar o assistente",
            local_migration_failed_default: "Ocorreu um erro ao salvar o assistente.",
            deleted_badge: "Excluído",
            deleted_state_title: "Este assistente da comunidade não está mais disponível",
            deleted_state_body: "O assistente original não está mais disponível nem é mais suportado. Você não pode mais continuar usando-o diretamente.",
            deleted_state_body_continue:
                "Se quiser continuar usando esta configuração, salve-a como seu próprio assistente. Você ainda pode consultar as conversas anteriores no modo somente leitura.",
            discovery_deleted_hint:
                "Este assistente da comunidade foi excluído por quem o criou e não está mais disponível. Você ainda pode ver o histórico anterior da conversa no modo somente leitura.",
            deleted_chat_warning: "Este assistente foi excluído. O histórico da conversa está somente para leitura.",
            missing_state_title: "Este assistente não está mais disponível",
            missing_chat_warning:
                "O assistente foi excluído. O histórico da sua conversa foi preservado e ainda pode ser consultado. Se você não precisar mais dele, pode excluí-lo.",
            deleted_state_history_action: "Histórico da conversa",
            deleted_state_no_history: "Não há histórico local de conversa disponível para este assistente.",
            legacy_state_title: "Assistente da comunidade descontinuado",
            legacy_state_hint:
                "Este assistente da comunidade não é mais suportado. Os históricos de conversas anteriores ainda podem ser consultados. Exclua este assistente se você não precisar mais dele."
        },
        toolsselector: {
            title: "Ferramentas disponíveis",
            select_all: "Selecionar todas",
            none: "Nenhuma ferramenta disponível.",
            apply: "Aplicar",
            cancel: "Cancelar"
        },
        globaltoasthandler: {
            dismiss_aria_label: "Dispensar notificação"
        },
        llmSelector: {
            title: "Seleção do modelo de linguagem",
            knowledge: "Limite de conhecimento",
            context: "Contexto",
            context_description: "Quanto texto o modelo consegue considerar de uma vez em uma conversa: mensagens, respostas e documentos juntos.",
            cost: "Custo",
            locked_by_assistant: "Definido por este assistente",
            rating: "{{value}} de {{max}}"
        }
    },
    tutorials: {
        back_to_overview: "Voltar à visão geral",
        title: "Aprenda",
        subtitle: "como o MUCGPT funciona",
        sections: {
            ki_background: {
                title: "Conhecimento de base",
                description: "Fundamentos e contexto da Inteligência Artificial"
            },
            tools: {
                title: "Ferramentas",
                description: "O que são ferramentas no contexto do MUCGPT?"
            },
            general_tips: {
                title: "Dicas de uso",
                description: "Dicas e boas práticas para usar o MUCGPT da melhor forma"
            }
        },
        progress: {
            stats: "{{completed}} de {{total}} seções concluídas",
            aria_label: "Progresso do tutorial"
        },
        navigation: {
            back_to_top: "Voltar ao topo",
            previous_tutorial: "Tutorial anterior",
            next_tutorial: "Próximo tutorial",
            previous_section: "Seção anterior",
            next_section: "Próxima seção"
        },
        ai_basics: {
            title: "Fundamentos de IA",
            description: "O que é IA e como ela funciona? Entenda os fundamentos dos sistemas modernos de IA.",
            progress: {
                title: "Progresso em Fundamentos de IA",
                stats: "{{completed}} de {{total}} seções concluídas"
            },
            sections: {
                titles: {
                    intro: "O que são modelos de linguagem",
                    training: "Treinamento",
                    functionality: "Como funciona",
                    access: "O que um modelo de linguagem sabe?",
                    conclusion: "Conclusão e perspectivas"
                },
                what_are_llms: {
                    title: "O que são grandes modelos de linguagem?",
                    description:
                        "Grandes modelos de linguagem (LLMs) são sistemas de IA treinados para compreender e gerar linguagem humana. Eles preveem a próxima palavra com base em enormes quantidades de texto.",
                    key_point: "Princípio central:",
                    key_explanation: "Os LLMs aprendem padrões entre palavras e conceitos e geram texto escolhendo a próxima palavra mais provável."
                },
                phases: {
                    title: "Treinamento"
                },
                training_phase: {
                    description:
                        "A fase de treinamento acontece uma vez, antes que um LLM possa ser usado. O modelo aprende a compreender e gerar linguagem usando enormes quantidades de dados de texto.",
                    steps_title: "O processo de treinamento inclui as seguintes etapas:",
                    key_concept: "Importante entender:",
                    key_explanation:
                        "O treinamento exige muitos recursos e é caro. Modelos grandes como o GPT-4 são treinados em centenas de GPUs durante semanas."
                },
                training: {
                    step1: {
                        title: "1. Coleta de dados",
                        description:
                            "Grandes quantidades de texto da web, de livros e de artigos são reunidas. Isso forma a base para a compreensão da linguagem."
                    },
                    step2: {
                        title: "2. Pré-treinamento",
                        description: "O modelo aprende a prever palavras e frases preenchendo partes que faltam no texto, em milhões de exemplos."
                    },
                    step3: {
                        title: "3. Ajuste fino",
                        description:
                            "O modelo pré-treinado continua sendo treinado com dados mais específicos, muitas vezes com orientação humana, para ficar mais útil e seguro."
                    },
                    step4: {
                        title: "4. RLHF",
                        description:
                            "O aprendizado por reforço com feedback humano (RLHF) ajuda o modelo a produzir respostas mais úteis e seguras, com base em avaliações feitas por pessoas."
                    }
                },
                how_it_works: {
                    title: "Como funciona",
                    intro: "Como um LLM funciona quando você faz uma pergunta? Exemplo: 'Como está o tempo hoje?'",
                    key_insight: "Ponto principal:",
                    key_explanation:
                        "Um LLM não 'entende' o texto como uma pessoa; ele reconhece padrões estatísticos do treinamento e sabe quais palavras costumam aparecer juntas.",
                    architecture_intro: "A base técnica é a arquitetura Transformer:",
                    step1: {
                        title: "A entrada é dividida (tokenização)",
                        description: "Seu texto é dividido em pedaços pequenos chamados tokens. Eles podem ser palavras inteiras ou partes de palavras."
                    },
                    step2: {
                        title: "Palavras viram números (embeddings)",
                        description: "Computadores trabalham com números, não com palavras. Cada token é convertido em uma lista de números.",
                        note: "Palavras parecidas têm padrões numéricos parecidos.",
                        example_title: "Exemplo simples:",
                        example_text: 'Em "O cachorro late", o modelo se concentra principalmente em "cachorro" e "late" — essas são as palavras importantes.'
                    },
                    step3: {
                        title: "Atenção e contexto (self-attention)",
                        description: "O modelo olha todas as palavras juntas e decide quais são importantes e como elas se relacionam."
                    },
                    step4: {
                        title: "Processamento das informações (feed-forward)",
                        description: "As informações combinadas passam por muitas camadas para detectar padrões complexos.",
                        analogy: "Como um detetive que junta as pistas."
                    },
                    step5: {
                        title: "Previsão da próxima palavra",
                        description: "O modelo produz uma lista de probabilidades para a próxima palavra e escolhe a mais provável."
                    },
                    step6: {
                        title: "Repetição até a resposta completa",
                        description: "Esse processo se repete para cada nova palavra até a resposta completa ser produzida."
                    },
                    analogy: {
                        title: "Analogia: o LLM como uma fábrica de textos",
                        description: "Pense em um LLM como uma fábrica de textos:",
                        input: "Estação de entrada:",
                        input_desc: "Seu texto é recebido e dividido.",
                        analysis: "Setor de análise:",
                        analysis_desc: "Cada palavra é examinada e colocada no contexto.",
                        production: "Linha de produção:",
                        production_desc: "A resposta é produzida palavra por palavra.",
                        quality: "Controle de qualidade:",
                        quality_desc: "Cada palavra é verificada quanto à plausibilidade."
                    }
                },
                access: {
                    title: "O que um modelo de linguagem sabe?",
                    training_data: {
                        title: "Dados de treinamento",
                        description:
                            "Os LLMs usam o conhecimento e os padrões aprendidos durante o treinamento, incluindo fatos, regras de linguagem e informações até uma certa data de corte."
                    },
                    conversation: {
                        title: "Conversa atual",
                        description: "O modelo tem acesso ao histórico da conversa atual para dar respostas que consideram o contexto."
                    },
                    tools: {
                        title: "Ferramentas extras",
                        description:
                            "A IA moderna pode receber ferramentas como busca na web ou acesso a bancos de dados para oferecer informações mais atuais ou específicas."
                    }
                },
                conclusion: {
                    title: "Conclusão",
                    intro: "Agora você sabe como funcionam os modelos de linguagem de IA! Os pontos principais:",
                    insight1: {
                        title: "Aprender e responder são etapas separadas",
                        description:
                            "Os modelos de IA aprendem uma vez a partir de grandes conjuntos de textos e depois respondem perguntas. Eles não aprendem fatos novos enquanto respondem."
                    },
                    insight2: {
                        title: "Previsão palavra por palavra",
                        description:
                            "A IA sempre prevê a próxima palavra provável. As respostas são montadas palavra por palavra. A IA não compreende de verdade, mas reconhece padrões."
                    },
                    insight3: {
                        title: "Perguntas claras = respostas melhores",
                        description: "Quanto mais específica for a sua pergunta, melhor será a resposta. Dê detalhes suficientes."
                    },
                    insight4: {
                        title: "Várias fontes de conhecimento",
                        description: "A IA usa o conhecimento do treinamento, a conversa atual e pode usar ferramentas como a busca na web para ajudar."
                    }
                }
            },
            intro: {
                title: "Fundamentos dos sistemas modernos de IA",
                description: "Entenda como sistemas modernos de IA, como os grandes modelos de linguagem (LLMs), funcionam e são treinados."
            },
            example: {
                title: "Como funcionam os grandes modelos de linguagem?",
                description: "Uma visão geral dos conceitos básicos e do funcionamento dos LLMs."
            },
            features: {
                understanding: {
                    title: "Entenda o funcionamento interno dos LLMs",
                    description: "Conheça os princípios centrais e a arquitetura dos grandes modelos de linguagem."
                },
                training_vs_inference: {
                    title: "Treinamento vs. inferência",
                    description: "Entenda a diferença entre a fase de treinamento e a fase de uso."
                },
                best_practices: {
                    title: "Comunicação eficaz",
                    description: "Aprenda a obter resultados melhores com prompts claros."
                }
            }
        },
        badges: {
            in_construction: "Em construção",
            popular: "Popular",
            new: "Novo"
        },
        prompt_engineering: {
            title: "Engenharia de prompts",
            description: "Aprenda a escrever prompts eficazes para obter respostas melhores da IA."
        },
        ai_agents: {
            title: "Agentes de IA",
            description: "Entenda como os agentes de IA funcionam e o que isso tem a ver com o MUCGPT."
        },
        ai_limitations: {
            title: "Limitações do MUCGPT",
            description: "O que o MUCGPT não consegue fazer?"
        },
        ai_applications: {
            title: "Possibilidades de uso do MUCGPT",
            description: "Antes, vimos o que o MUCGPT não pode fazer. Agora, vamos ver o que o MUCGPT pode fazer."
        },
        high_risk: {
            title: "Finalidades de alto risco",
            description: "Quando o uso de IA é considerado uma finalidade de alto risco e o que você deve ter em mente.",
            toc_title: "Nesta página",
            sections: {
                titles: {
                    intro: "O que são finalidades de IA de alto risco?",
                    relevant: "Áreas principais",
                    other: "Outras áreas",
                    check: "Verificação",
                    conclusion: "O essencial"
                }
            },
            intro: {
                title: "O que são finalidades de IA de alto risco?",
                description:
                    "Com o AI Act (Regulamento da UE sobre IA), a União Europeia define como a inteligência artificial pode ser usada. Sistemas de alto risco incluem, entre outros, sistemas de IA que tomam ou influenciam de forma significativa decisões ou avaliações importantes sobre pessoas em áreas sensíveis. Sistemas de IA de alto risco estão sujeitos a requisitos legais especiais. O MUCGPT não se destina a essas áreas de uso. Por isso, os assistentes no MUCGPT não podem assumir tarefas de alto risco."
            },
            overview: {
                title: "Quais áreas são consideradas de alto risco?",
                description:
                    "O Anexo III do Regulamento da UE sobre IA nomeia oito áreas. Quatro delas são especialmente relevantes para o trabalho com o MUCGPT; as outras apresentamos de forma breve."
            },
            relevant: {
                title: "Estas quatro áreas são especialmente importantes para o MUCGPT",
                description:
                    "Nessas áreas, o uso de assistentes traz um risco especialmente alto de descrever uma finalidade não permitida. Olhe com atenção redobrada aqui.",
                not_allowed_label: "Não permitido, por exemplo:",
                allowed_label: "Permitido:",
                migration: {
                    title: "Migração, asilo e controle de fronteiras",
                    description:
                        "Assistentes não podem ser usados para identificar, avaliar ou monitorar pessoas em conexão com fuga, asilo ou controle de fronteiras. A análise ou avaliação automatizada de pedidos de asilo e de visto também não é permitida.",
                    not_allowed:
                        "Um assistente que verifica a credibilidade de declarações de um processo de asilo ou que deve identificar pessoas na fronteira."
                },
                services: {
                    title: "Acesso a serviços públicos",
                    description:
                        "Assistentes não podem verificar nem decidir se uma pessoa tem direito a benefícios do Estado, como renda básica, auxílio-moradia ou serviços de saúde. Também não podem avaliar ou classificar chamadas de emergência, despachar ou priorizar serviços de emergência e resgate, nem oferecer sistemas de triagem de pacientes no atendimento de emergência.",
                    not_allowed: "Um assistente que usa dados do caso para avaliar se um pedido de auxílio-moradia deve ser aprovado ou recusado."
                },
                hr: {
                    title: "Emprego e pessoal",
                    description:
                        "Assistentes não podem avaliar, classificar ou monitorar de forma automática candidatos ou funcionários. Isso também inclui sugestões de demissão ou promoção.",
                    not_allowed: "Um assistente que filtra currículos e cria um ranking dos candidatos."
                },
                education: {
                    title: "Educação e formação profissional",
                    description: "Assistentes não podem decidir sobre admissões, atribuir notas finais ou classificar o nível de escolaridade de uma pessoa.",
                    not_allowed: "Um assistente que dá notas finais a provas ou decide se uma criança está apta para o ensino médio acadêmico."
                }
            },
            other: {
                title: "Outras finalidades de alto risco em resumo",
                description:
                    "O AI Act também nomeia estas áreas. Elas quase não têm papel no MUCGPT, porque o sistema, por exemplo, não processa dados biométricos e não controla infraestrutura. Mesmo assim, usos correspondentes não são permitidos.",
                biometrics: {
                    title: "Biometria",
                    description: "Identificação remota de pessoas, categorização por características sensíveis e reconhecimento de emoções."
                },
                infrastructure: {
                    title: "Infraestrutura crítica",
                    description:
                        "IA como componente de segurança para o fornecimento de eletricidade, água, gás e calor, o trânsito nas vias ou a infraestrutura digital crítica."
                },
                law_enforcement: {
                    title: "Aplicação da lei",
                    description: "Avaliação do risco de infrações penais, detectores de mentira e avaliação de provas."
                },
                justice: {
                    title: "Administração da justiça e eleições",
                    description: "Apoio a tribunais na interpretação e aplicação da lei, bem como influência sobre eleições."
                }
            },
            check: {
                title: "A verificação automática no editor de assistentes",
                description:
                    "Quando você cria ou edita um assistente, pode pedir a verificação do prompt do sistema no editor. O MUCGPT procura formulações que indiquem um possível caso de uso de alto risco não permitido em uma das quatro áreas descritas. Você vê o resultado diretamente no editor.",
                disclaimer_title: "Importante:",
                disclaimer:
                    "A verificação é uma orientação, e não uma avaliação jurídica ou definitiva. Ela considera apenas o prompt do sistema armazenado do assistente e pode deixar passar indícios ou ser cautelosa demais. O que importa é o uso pretendido de fato.",
                steps_title: "Se a verificação indicar um possível caso de uso de alto risco:",
                step1: "Leia de novo, com atenção, o prompt do sistema do assistente.",
                step2: "Pense se o seu assistente se encaixa em uma das áreas descritas.",
                step3: "Ajuste o prompt do sistema do assistente se ele descrever uma tarefa crítica ou estiver formulado de forma ambígua.",
                step4: "Se você estiver em dúvida, entre em contato com as pessoas responsáveis pelo MUCGPT.",
                outro: "Mesmo sem um aviso, você continua responsável: ao salvar, você confirma que o uso pretendido do assistente não corresponde a nenhum caso de uso de alto risco que seja proibido no MUCGPT."
            },
            links: {
                title: "Links úteis",
                eu_ai_act: "AI Act da UE, Anexo III: sistemas e finalidades de IA de alto risco",
                contact: "Dúvidas ou insegurança? Escreva para nós:"
            },
            tips: {
                no_decisions: {
                    title: "Nenhuma decisão de grande impacto sobre pessoas",
                    description: "O MUCGPT não pode ser usado para avaliações, classificações ou decisões de seleção correspondentes."
                },
                orientation: {
                    title: "A verificação é apenas uma orientação",
                    description: "O resultado pode trazer indícios, mas não é uma avaliação definitiva."
                },
                contact: {
                    title: "O uso real é o que decide",
                    description: "O que decide é para que o assistente é usado de fato. A verificação só pode considerar as instruções armazenadas."
                }
            }
        },
        tools: {
            title: "Visão geral",
            description: "Saiba o que são ferramentas no contexto do MUCGPT e como você pode usá-las de forma eficaz.",
            progress: {
                title: "Progresso do tutorial de ferramentas"
            },
            sections: {
                titles: {
                    intro: "Introdução",
                    selection: "Seleção de ferramentas",
                    usage: "Uso"
                },
                intro: {
                    title: "O que são ferramentas de IA?",
                    description:
                        "Ferramentas de IA são funções especializadas que acrescentam capacidades avançadas aos modelos de linguagem. Elas permitem que a IA realize tarefas específicas, como pesquisa na web ou simplificação de textos.",
                    key_point: "Importante:",
                    key_explanation: "As ferramentas ampliam as capacidades centrais da IA e permitem buscar informações atuais ou fazer cálculos complexos."
                },
                selection: {
                    title: "Seleção de ferramentas",
                    description: "Escolher as ferramentas certas é decisivo para obter bons resultados. Cada ferramenta é otimizada para tarefas específicas.",
                    simplify: {
                        title: "Simplificar",
                        description: "Traduz textos complexos para linguagem simples"
                    }
                },
                usage: {
                    title: "Usar ferramentas",
                    description: "Experimente a seleção de ferramentas. As ferramentas escolhidas serão ativadas automaticamente na geração da resposta."
                }
            },
            intro: {
                title: "O que são ferramentas?",
                description:
                    "Ferramentas são funções especializadas que realizam tarefas difíceis. O MUCGPT pode decidir usá-las para chegar a resultados melhores. Exemplos incluem obter informações que não estão nos dados de treinamento (por exemplo, por buscas na web ou pela conexão com a nossa busca de IA no localizador de serviços)."
            },
            example: {
                title: "Assim funciona a seleção de ferramentas:",
                description: ""
            },
            tips: {
                relevant: {
                    title: "Selecione só as ferramentas relevantes",
                    description:
                        "Escolha apenas as ferramentas de que você realmente precisa no momento. Ferramentas demais podem deixar a resposta mais lenta ou levar a resultados ruins."
                },
                select_relevant: {
                    title: "Selecione ferramentas relevantes:",
                    description: "Escolha só as ferramentas de que você realmente precisa para obter os melhores resultados."
                },
                combine_wisely: {
                    title: "Combine de forma estratégica:",
                    description: "Combine ferramentas de forma estratégica para tarefas complexas e aproveite melhor a eficiência delas."
                },
                clear_instructions: {
                    title: "Dê instruções claras:",
                    description: "Dê instruções claras ao usar várias ferramentas, para que a IA possa trabalhar da melhor forma."
                }
            },
            buttons: {
                show_example: "Mostrar exemplo"
            }
        },
        simplify: {
            title: "Ferramenta de simplificação de texto",
            description: "Saiba como traduzir textos complexos para uma linguagem simples e compreensível.",
            progress: {
                title: "Progresso do tutorial de simplificação"
            },
            sections: {
                titles: {
                    intro: "Introdução",
                    example: "Exemplo",
                    tips: "Dicas"
                },
                intro: {
                    title: "O que é a ferramenta de simplificação de texto?",
                    description:
                        "A ferramenta de simplificação de texto traduz textos complexos para linguagem simples segundo o padrão A2. Ela usa IA com verificações automáticas de qualidade para tornar os textos mais compreensíveis e acessíveis."
                },
                example: {
                    title: "Exemplo de simplificação de texto",
                    description: ""
                },
                tips: {
                    title: "Dicas",
                    description: "Orientações práticas para usar bem a ferramenta de simplificação de texto."
                }
            },
            intro: {
                title: "O que é a ferramenta de simplificação de texto?",
                description:
                    "A ferramenta de simplificação de texto traduz textos complexos para linguagem simples segundo o padrão A2. Ela usa IA com verificações automáticas de qualidade para tornar os textos mais compreensíveis e acessíveis."
            },
            example: {
                title: "Exemplo de simplificação de texto",
                description: ""
            },
            tips: {
                length: {
                    title: "Considere o tamanho do texto",
                    description: "Divida textos muito longos em partes menores para obter resultados melhores."
                },
                review: {
                    title: "Confira os resultados",
                    description: "Leia o texto simplificado e verifique se todas as informações importantes estão incluídas."
                },
                target: {
                    title: "Público-alvo",
                    description:
                        "A linguagem simples ajuda pessoas com dificuldades de aprendizagem, quem está aprendendo o idioma e qualquer pessoa que prefira textos simples."
                }
            }
        },
        best_practices: {
            title: "Boas práticas",
            description: "Métodos comprovados para usar assistentes de IA de forma eficaz."
        },
        productivity_tips: {
            title: "Dicas de produtividade",
            description: "Aumente sua produtividade com truques e atalhos úteis."
        },
        tips: {
            title: "Dicas e truques"
        },
        buttons: {
            show_example: "Mostrar exemplo",
            hide_example: "Ocultar exemplo",
            try_example: "Experimentar exemplo no chat"
        }
    }
} as const;
