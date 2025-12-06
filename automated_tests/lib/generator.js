// ============================================
// GERADOR DE LOGS METRÔ (PMO)
// ============================================

class MetroLogGenerator {
  
    static getProjects() {
      return ["PRJ-Met-001", "PRJ-Met-002", "PRJ-Met-003"];
    }
  
    static getUsers() {
      return [
        "user@metro.sp.gov.br",
        "admin@metro.sp.gov.br",
        "pm@metro.sp.gov.br",
        "analyst@metro.sp.gov.br"
      ];
    }
  
    static getTimestamp(isNightOperation = false) {
      const now = new Date();
      if (isNightOperation) {
        // Força horário entre 00h-05h (horário de Brasília)
        const hour = Math.floor(Math.random() * 5); // 0-4
        const minute = Math.floor(Math.random() * 60);
        now.setHours(hour, minute, 0, 0);
      }
      return now.toISOString();
    }
  
    static randomChoice(array) {
      return array[Math.floor(Math.random() * array.length)];
    }
  
    static randomFloat(min, max, decimals = 2) {
      return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
    }
  
    static randomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
  
    // ============================================
    // EVENTOS DE ORÇAMENTO
    // ============================================
  
    static generateBudgetChangeLog(anomalous = false) {
      const baseBudget = this.randomFloat(500000, 2000000, 2);
      let budgetOld, budgetNew;
  
      if (anomalous) {
        // Variação > ±50%
        const variation = this.randomFloat(0.55, 1.5); // 55% a 150%
        const isIncrease = Math.random() > 0.5;
        budgetOld = baseBudget;
        budgetNew = isIncrease 
          ? baseBudget * (1 + variation)
          : baseBudget * Math.max(0.01, 1 - Math.min(variation, 0.99)); // Limita redução a 99%
      } else {
        // Variação normal < 50%
        const variation = this.randomFloat(0.01, 0.45); // 1% a 45%
        const isIncrease = Math.random() > 0.5;
        budgetOld = baseBudget;
        budgetNew = isIncrease 
          ? baseBudget * (1 + variation)
          : baseBudget * (1 - variation);
      }
  
      return {
        source: "sharepoint",
        event_type: "budget_change",
        timestamp: this.getTimestamp(),
        project_id: this.randomChoice(this.getProjects()),
        user_id: this.randomChoice(this.getUsers()),
        payload: {
          budget_old: parseFloat(budgetOld.toFixed(2)),
          budget_new: parseFloat(budgetNew.toFixed(2)),
          change_reason: anomalous ? "Ajuste emergencial" : "Revisão trimestral"
        }
      };
    }
  
    // ============================================
    // EVENTOS DE CRONOGRAMA
    // ============================================
  
    static generateScheduleChangeLog(anomalous = false) {
      const now = new Date();
      const baseDeadline = new Date(now);
      baseDeadline.setMonth(baseDeadline.getMonth() + 6);
  
      let deadlineOld, deadlineNew, progressOld, progressNew;
  
      if (anomalous) {
        // Atraso > 90 dias ou regresso de progresso > 20%
        const delayDays = this.randomInt(91, 365);
        deadlineOld = new Date(baseDeadline);
        deadlineNew = new Date(baseDeadline);
        deadlineNew.setDate(deadlineNew.getDate() + delayDays);
  
        progressOld = this.randomFloat(50, 90);
        progressNew = progressOld - this.randomFloat(21, 40); // Regresso > 20%
      } else {
        // Mudança normal
        const delayDays = this.randomInt(-30, 30);
        deadlineOld = new Date(baseDeadline);
        deadlineNew = new Date(baseDeadline);
        deadlineNew.setDate(deadlineNew.getDate() + delayDays);
  
        progressOld = this.randomFloat(20, 80);
        progressNew = progressOld + this.randomFloat(-10, 15);
      }
  
      return {
        source: "sharepoint",
        event_type: "schedule_change",
        timestamp: this.getTimestamp(),
        project_id: this.randomChoice(this.getProjects()),
        user_id: this.randomChoice(this.getUsers()),
        payload: {
          deadline_old: deadlineOld.toISOString().split('T')[0],
          deadline_new: deadlineNew.toISOString().split('T')[0],
          progress_old: parseFloat(progressOld.toFixed(2)),
          progress_new: parseFloat(progressNew.toFixed(2)),
          change_reason: anomalous ? "Problemas na execução" : "Revisão de cronograma"
        }
      };
    }
  
    // ============================================
    // EVENTOS DE EXCLUSÃO EM MASSA
    // ============================================
  
    static generateMassDeleteLog(anomalous = false, entityType = null) {
      const entity = entityType || this.randomChoice(["card", "file"]);
      const deletedCount = anomalous 
        ? this.randomInt(21, 100) // > 20 itens (anômalo)
        : this.randomInt(1, 10);  // < 20 itens (normal)
  
      const deletedIds = Array.from({ length: Math.min(deletedCount, 10) }, (_, i) => 
        `${entity}-${this.randomInt(1000, 9999)}-${i}`
      );
  
      return {
        source: entity === "card" ? "miro" : "sharepoint",
        event_type: "mass_delete",
        timestamp: this.getTimestamp(),
        project_id: this.randomChoice(this.getProjects()),
        user_id: this.randomChoice(this.getUsers()),
        payload: {
          entity_type: entity,
          deleted_count: deletedCount,
          deleted_ids: deletedIds,
          deletion_reason: anomalous ? "Limpeza de dados" : "Atualização de estrutura"
        }
      };
    }
  
    // ============================================
    // EVENTOS GENÉRICOS (Miro/SharePoint)
    // ============================================
  
    static generateProjectStatusUpdateLog() {
      return {
        source: "sharepoint",
        event_type: "project_status_update",
        timestamp: this.getTimestamp(),
        project_id: this.randomChoice(this.getProjects()),
        payload: {
          current_phase: this.randomChoice(["Planejamento", "Execução", "Monitoramento"]),
          health_score: this.randomChoice(["Green", "Yellow", "Red"]),
          schedule: {
            spi: this.randomFloat(0.7, 1.1, 2),
            progress_percentage: this.randomFloat(10, 90, 2),
            forecast_completion_date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          risks: [
            {
              risk_id: `R-${this.randomInt(1, 100)}`,
              description: this.randomChoice([
                "Atraso na entrega de materiais",
                "Aumento do custo de aço",
                "Problema na licença ambiental",
                "Conflito de agenda da equipe"
              ]),
              probability: this.randomChoice(["Baixa", "Média", "Alta"]),
              impact: this.randomChoice(["Baixo", "Médio", "Alto"]),
              status: "Ativo"
            }
          ]
        }
      };
    }
  
    static generateBenefitMapUpdateLog() {
      return {
        source: "miro",
        event_type: "benefit_map_update",
        timestamp: this.getTimestamp(),
        project_id: "PRJ-Met-001",
        payload: {
          strategic_objective: "Expansão da rede metrô",
          benefits_structure: [
            {
              benefit_id: "BEN-01",
              description: "Aumento de passageiros transportados em 20%",
              target_value: 1200000,
              measure_unit: "passageiros/dia",
              deadline: "2027-01-01",
              linked_deliverables: ["Estação A concretada", "Nova frota de trens"]
            }
          ]
        }
      };
    }
  
    // ============================================
    // GERADOR PRINCIPAL COM CENÁRIOS
    // ============================================
  
    static generateLog(scenario = "random") {
      const scenarios = {
        budget_normal: () => this.generateBudgetChangeLog(false),
        budget_anomalous: () => this.generateBudgetChangeLog(true),
        schedule_normal: () => this.generateScheduleChangeLog(false),
        schedule_anomalous: () => this.generateScheduleChangeLog(true),
        mass_delete_normal: () => this.generateMassDeleteLog(false),
        mass_delete_anomalous: () => this.generateMassDeleteLog(true),
        project_status: () => this.generateProjectStatusUpdateLog(),
        benefit_map: () => this.generateBenefitMapUpdateLog(),
        night_budget: () => {
          const log = this.generateBudgetChangeLog(true);
          log.timestamp = this.getTimestamp(true); // Força horário noturno
          return log;
        },
        night_mass_delete: () => {
          const log = this.generateMassDeleteLog(true);
          log.timestamp = this.getTimestamp(true); // Força horário noturno
          return log;
        },
        random: () => {
          const options = [
            () => this.generateBudgetChangeLog(Math.random() > 0.7),
            () => this.generateScheduleChangeLog(Math.random() > 0.7),
            () => this.generateMassDeleteLog(Math.random() > 0.7),
            () => this.generateProjectStatusUpdateLog(),
            () => this.generateBenefitMapUpdateLog()
          ];
          return this.randomChoice(options)();
        }
      };
  
      const generator = scenarios[scenario] || scenarios.random;
      return generator();
    }
  }
  
  module.exports = MetroLogGenerator;
  
  