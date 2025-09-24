# Makefile pour le projet CodeCraft
# Automatise les commandes Docker Compose courantes

# Variables
COMPOSE = docker compose
COMPOSE_FILE = compose.yml

# Couleurs pour rendre la sortie plus lisible
GREEN = \033[0;32m
YELLOW = \033[0;33m
RED = \033[0;31m
NC = \033[0m # No Color

.PHONY: help up down build logs restart clean ps shell-frontend shell-backend shell-db status env-check test-judge0 prod

# Cible par défaut qui affiche l'aide
help:
	@echo "${YELLOW}Makefile pour le projet CodeCraft${NC}"
	@echo ""
	@echo "${GREEN}Commandes disponibles :${NC}"
	@echo "  ${GREEN}make up${NC}              - Démarrer tous les services"
	@echo "  ${GREEN}make down${NC}            - Arrêter tous les services"
	@echo "  ${GREEN}make build${NC}           - Reconstruire tous les services"
	@echo "  ${GREEN}make logs${NC}            - Afficher les logs de tous les services"
	@echo "  ${GREEN}make logs-frontend${NC}   - Afficher uniquement les logs du frontend"
	@echo "  ${GREEN}make logs-backend${NC}    - Afficher uniquement les logs du backend"
	@echo "  ${GREEN}make logs-judge0${NC}     - Afficher uniquement les logs de Judge0"
	@echo "  ${GREEN}make logs-db${NC}         - Afficher uniquement les logs de la base de données"
	@echo "  ${GREEN}make restart${NC}         - Redémarrer tous les services"
	@echo "  ${GREEN}make clean${NC}           - Tout arrêter et supprimer les volumes"
	@echo "  ${GREEN}make ps${NC}              - Lister l'état des services"
	@echo "  ${GREEN}make shell-frontend${NC}  - Ouvrir un shell dans le conteneur frontend"
	@echo "  ${GREEN}make shell-backend${NC}   - Ouvrir un shell dans le conteneur backend"
	@echo "  ${GREEN}make shell-db${NC}        - Ouvrir un shell dans le conteneur de la base de données"
	@echo "  ${GREEN}make status${NC}          - Vérifier l'état de santé des services"
	@echo "  ${GREEN}make env-check${NC}       - Vérifier la présence du fichier .env"
	@echo "  ${GREEN}make test-judge0${NC}     - Tester Judge0 avec un code Python simple"
	@echo "  ${GREEN}make prod${NC}            - Builder et lancer la stack de production"

# Vérifier la présence du fichier .env
env-check:
	@if [ ! -f $(ENV_FILE) ]; then \
		echo "${RED}Le fichier $(ENV_FILE) n'existe pas. Veuillez le créer à partir du modèle .env.example.${NC}"; \
		exit 1; \
	fi

# Démarrer tous les services en mode détaché
up: env-check
	@echo "${GREEN}Démarrage des services...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) up -d
	@echo "${GREEN}Services démarrés !${NC}"

# Arrêter tous les services
down: env-check
	@echo "${YELLOW}Arrêt des services...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) down
	@echo "${GREEN}Services arrêtés.${NC}"

# Construire ou reconstruire les services
build: env-check
	@echo "${YELLOW}Reconstruction des services...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) build
	@echo "${GREEN}Services reconstruits.${NC}"

# Afficher les logs de tous les services
logs: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) logs -f

# Afficher les logs du frontend uniquement
logs-frontend: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) logs -f frontend

# Afficher les logs du backend uniquement
logs-backend: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) logs -f backend

# Afficher les logs de Judge0 uniquement
logs-judge0: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) logs -f judge0

# Afficher les logs de la base de données uniquement
logs-db: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) logs -f db

# Redémarrer tous les services
restart: env-check
	@echo "${YELLOW}Redémarrage des services...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) restart
	@echo "${GREEN}Services redémarrés.${NC}"

# Tout arrêter et supprimer les volumes (ATTENTION : supprime les données)
clean: env-check
	@echo "${RED}ATTENTION: Cette commande va supprimer toutes les données persistantes!${NC}"
	@read -p "Êtes-vous sûr? (y/n) " -n 1 -r; \
	echo ""; \
	if [[ $$REPLY =~ ^[Yy]$$ ]]; then \
		echo "${RED}Suppression des services et volumes...${NC}"; \
		$(COMPOSE) -f $(COMPOSE_FILE) down -v; \
		echo "${RED}Nettoyage terminé.${NC}"; \
	else \
		echo "${GREEN}Opération annulée.${NC}"; \
	fi

# Lister l'état des services
ps: env-check
	@$(COMPOSE) -f $(COMPOSE_FILE) ps

# Ouvrir un bash dans le conteneur frontend
bash-frontend: env-check
	@echo "${GREEN}Ouverture d'un bash dans le conteneur frontend...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) exec frontend sh

# Ouvrir un bash dans le conteneur backend
bash-backend: env-check
	@echo "${GREEN}Ouverture d'un bash dans le conteneur backend...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) exec backend bash

# Ouvrir un bash dans le conteneur de la base de données
bash-db: env-check
	@echo "${GREEN}Ouverture d'un bash dans le conteneur de la base de données...${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) exec db bash

# Vérifier l'état de santé des services
status: env-check
	@echo "${YELLOW}Vérification de l'état des services...${NC}"
	@echo "${GREEN}Services en cours d'exécution:${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) ps --services --filter "status=running" | grep -v "Name" || echo "  Aucun service en cours d'exécution"
	@echo "${RED}Services arrêtés ou en erreur:${NC}"
	@$(COMPOSE) -f $(COMPOSE_FILE) ps --services --filter "status=exited" --filter "status=dead" --filter "status=paused" | grep -v "Name" || echo "  Tous les services fonctionnent correctement"

# Tester Judge0 avec curl
# Exemple : envoie un code Python simple à Judge0 et affiche la réponse
# Nécessite que Judge0 soit démarré et accessible sur localhost:2358

test-judge0:
	@echo "${YELLOW}Test Judge0 avec un code Python simple...${NC}"
	@curl -s -X POST \
	  -H "Content-Type: application/json" \
	  -H "CodeCraft-Auth-Token: qKTpn2pC5vrbBYru5RY6STLhjhxxACEZ" \
	  -d '{"language_id":71, "source_code":"print(\"Hello, World!\")"}' \
	  http://localhost:2358/submissions/?base64_encoded=false | jq

# Build prod images and start containers
prod:
	$(COMPOSE) -f docker-compose.prod.yml up --build -d
