// ============================================
// GERADOR DE LOGS (CORE)
// ============================================

class MiroLogGenerator {
  
  static generateId() {
    return `3458764${Math.floor(Math.random() * 900000000)}`;
  }

  static generateUserId() {
    return `3074457${Math.floor(Math.random() * 900000000)}`;
  }

  static getTimestamp() {
    return new Date().toISOString();
  }

  static generateCreatedLog() {
    return {
      event: 'item_created',
      timestamp: this.getTimestamp(),
      board_id: '3458764595883030614',
      user_id: this.generateUserId(),
      item: {
        id: this.generateId(),
        type: 'card',
        data: {
          title: `Nova tarefa ${Math.floor(Math.random() * 1000)}`,
          description: 'Card criado via simulador',
          status: 'open',
          tags: ['simulado', 'teste']
        },
        position: {
          x: Math.floor(Math.random() * 1000),
          y: Math.floor(Math.random() * 1000)
        },
        geometry: {
          width: 200,
          height: 150
        },
        created_at: this.getTimestamp(),
        created_by: this.generateUserId()
      }
    };
  }

  static generateUpdatedLog() {
    const cardId = this.generateId();
    return {
      event: 'item_updated',
      timestamp: this.getTimestamp(),
      board_id: '3458764595883030614',
      user_id: this.generateUserId(),
      item: {
        id: cardId,
        type: 'card',
        changes: {
          title: {
            old: 'Tarefa antiga',
            new: `Tarefa atualizada ${Math.floor(Math.random() * 1000)}`
          },
          status: {
            old: 'open',
            new: 'in_progress'
          },
          description: {
            old: 'Descrição antiga',
            new: 'Descrição atualizada pelo usuário'
          }
        },
        updated_at: this.getTimestamp(),
        updated_by: this.generateUserId()
      }
    };
  }

  static generateMovedLog() {
    const cardId = this.generateId();
    const oldX = Math.floor(Math.random() * 1000);
    const oldY = Math.floor(Math.random() * 1000);
    
    return {
      event: 'item_moved',
      timestamp: this.getTimestamp(),
      board_id: '3458764595883030614',
      user_id: this.generateUserId(),
      item: {
        id: cardId,
        type: 'card',
        position: {
          old: { x: oldX, y: oldY },
          new: { 
            x: oldX + Math.floor(Math.random() * 200) - 100,
            y: oldY + Math.floor(Math.random() * 200) - 100
          }
        },
        moved_at: this.getTimestamp(),
        moved_by: this.generateUserId()
      }
    };
  }

  static generateDeletedLog() {
    return {
      event: 'item_deleted',
      timestamp: this.getTimestamp(),
      board_id: '3458764595883030614',
      user_id: this.generateUserId(),
      item: {
        id: this.generateId(),
        type: 'card',
        deleted_at: this.getTimestamp(),
        deleted_by: this.generateUserId()
      }
    };
  }
}

module.exports = MiroLogGenerator;