# Guide d'installation et d'utilisation de Judge0

Ce dossier contient une instance de Judge0 (v1.13.1), un moteur d'exécution de code source dans des environnements isolés. Ce guide explique comment installer, démarrer et utiliser Judge0 localement.

## Prérequis
- [Docker](https://www.docker.com/get-started) : permet de lancer des conteneurs pour exécuter Judge0 sans installation complexe.
- [Docker Compose](https://docs.docker.com/compose/) : facilite la gestion de plusieurs conteneurs nécessaires à Judge0.

## Installation et démarrage

1. Ouvrez un terminal dans ce dossier (`judge0-v1.13.1`).
2. Lancez la stack Judge0 avec Docker Compose :

```bash
docker compose up -d
```

Cette commande télécharge les images nécessaires et démarre tous les services Judge0 en arrière-plan.

3. Pour vérifier que les services sont bien lancés :

```bash
docker compose ps
```

Cette commande affiche l'état des conteneurs Judge0.

## Utilisation

- L'API Judge0 sera accessible par défaut sur `http://localhost:2358`.
- Vous pouvez interagir avec l'API pour soumettre du code, récupérer les résultats, etc.
- Consultez la documentation officielle pour les endpoints : https://ce.judge0.com/

## Arrêt des services

Pour arrêter Judge0 :

```bash
docker compose down
```

Cette commande arrête et supprime les conteneurs lancés par Docker Compose.

## Récupérer la liste des langages supportés :

Cette commande permet d'obtenir la liste des langages de programmation que Judge0 peut exécuter. Remplacez `[AuthToken]` et `[token]` par vos valeurs si nécessaire.

```bash
curl -s -X GET \
      -H "Content-Type: application/json" \
      -H "[AuthToken]: [token]" \
      http://localhost:2358/languages/?base64_encoded=false | jq
```

output : 

```json
[
    {
        "id": 71,
        "name": "Python (3.8.1)"
    },
    {
        "id": 51,
        "name": "C# (Mono 6.6.0.161)"
    },
    ...
]
```

## Créer une submissions :

Cette commande permet de soumettre un code source à exécuter. Remplacez `[AuthToken]`, `[token]`, `[LANGUAGE_ID]` et `[CODE]` par vos valeurs.

```bash
curl -s -X POST \
      -H "Content-Type: application/json" \
      -H "[AuthToken]: [token]" \
      -d '{"language_id":[LANGUAGE_ID], "source_code":"[CODE]"}' \
      http://localhost:2358/submissions/?base64_encoded=false | jq
```

output : 

```json
{
    "token": "[TOKEN]"
}
```

## Visionner une submissions :

Cette commande permet de récupérer le résultat d'une soumission à partir de son token. Remplacez `[AuthToken]`, `[token]` et `[TOKEN]` par vos valeurs.

```bash
curl -s -X GET \
      -H "Content-Type: application/json" \
      -H "[AuthToken]: [token]" \
      http://localhost:2358/submissions/[TOKEN]/?base64_encoded=false | jq
```

output : 

```json
{
    "stdout": "Hello World !\n",
    "time": "0.012",
    "memory": 3352,
    "stderr": null,
    "token": "f240bca2-de8a-47cc-a8c9-e05ee096b501",
    "compile_output": null,
    "message": null,
    "status": {
        "id": 3,
        "description": "Accepted"
    }
}
```