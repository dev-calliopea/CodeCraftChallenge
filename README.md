# FICHE PROJET HACKATHON

**Titre du Projet :** CodeCraft Challenge - Plateforme de Défis de Code

**Date :** Lundi 19 Mai 2025

* **login des membres :**
    *   **Carla BIZZARI :** bizzar_c
    *   **Corentin LEBAS :** lebas_c
    *   **Maxime BARTOLI :** bartol_m
    *   **Victoire TOCHON :** tochon_v
    *   **Clément RIO :** clemen_r
    *   **Tarek BERNOUSSI :** bernou_t
---

## **1. Contextualisation**

### Pitch du Projet :
Développer une plateforme web interactive où les développeurs peuvent tester et améliorer leurs compétences en programmation en résolvant des défis de code. Les utilisateurs pourront soumettre leurs solutions dans divers langages et recevoir un feedback instantané sur leur validité et performance.

###  Valeur Ajoutée Technique :
**Mise en place d'un environnement d'exécution de code sécurisé et isolé** (via Judge0 ou une solution Docker maison) capable d'évaluer des soumissions dans plusieurs langages.

**Création d'une API backend robuste** pour gérer les défis, les soumissions utilisateurs et l'orchestration de l'évaluation.

**Développement d'une interface utilisateur réactive et intuitive** (Frontend) pour une expérience utilisateur fluide.

**Intégration de multiples technologies** pour un système complet et fonctionnel en un temps limité.

---

## **2. Description de l'Équipe**

**Composition de l'Équipe :**
    Nous sommes une équipe de 6 membres dont 5 membres spécialiser en developpement web mobile et UX/UI et un dernier membre spécialiser en innovation.

*   **Responsabilités de Chacun dans le Projet (Exemple à adapter) :**
    *   **Rio Clément - Backend Principal :** Conception de l'API backend, intégration du moteur d'exécution de code (Judge0), logique d'évaluation des soumissions.
    *   **Bartoli Maxime - Frontend Principal (UI/UX) :** Conception et développement de l'interface utilisateur (affichage des défis, éditeur de code), expérience utilisateur globale.
    *   **Lebas Corentin - Frontend (Fonctionnalités) & Intégration API :** Implémentation des interactions frontend (soumission, affichage des résultats), liaison avec l'API backend.
    *   **Tochon Victoire - Backend (Base de Données) & Contenu :** Conception et gestion de la base de données (défis, cas de tests), création et intégration du contenu initial des défis.
    *   **Bernoussi Tarek - DevOps & Support Backend/Frontend :** Mise en place de l'infrastructure de déploiement, support sur les aspects transverses (configuration Judge0, debug, tests).
    *   **Bizzari Carla – Responsable Gamification & Profil Utilisateur :** Conception et développement du système de progression (badges, XP, score), affichage des profils utilisateurs (anecdotes, historique de soumissions), intégration des éléments de gamification dans l’interface.

---

## **3. Description du Projet**

*   **En Quoi Consiste Votre Solution (en quelques mots) :**
    Notre solution est une application web permettant aux utilisateurs de :
    1.  Consulter une liste de défis de programmation.
    2.  Lire la description d'un défi spécifique.
    3.  Écrire et soumettre leur code dans un éditeur intégré, en choisissant leur langage.
    4.  Recevoir un verdict immédiat (Accepté, Erreur, etc.) basé sur l'exécution de leur code contre des cas de test prédéfinis.

*   **Technologies Utilisées (Choix Technologiques et Architecturaux) :**
    *   **Frontend :**
        *   **Framework :** React avec Vite
        *   **Styling :** Material Design 3
        *   **Éditeur de Code :** Monaco Editor
    *   **Backend :**
        *   **Framework/Langage :** Node.js avec Express.js ou Fastify / Le choix sera fais pas le développeur backend
    *   **Moteur d'Exécution de Code :**
        *   **Principal :** Judge0
    *   **Base de Données :**
        *   PostgreSQL/MySQL
    *   **Déploiement :**
        *   **Frontend :** Vercel ou Netlify.
        *   **Backend (& Judge0 si auto-hébergé) :** Railway.app, Fly.io, ou Render.com.
    *   **Contrôle de Version :** Git & GitHub/GitLab.

    **Architecture Générale :**
    L'architecture est basée sur une logique de microservice. Le frontend (interface utilisateur dans le navigateur), le backend (API et logique métier), la base de données et Judge0. Le backend communique avec le moteur d'exécution de code (Judge0) pour évaluer les soumissions de manière sécurisée. Une base de données stocke les informations sur les défis et les cas de test.
