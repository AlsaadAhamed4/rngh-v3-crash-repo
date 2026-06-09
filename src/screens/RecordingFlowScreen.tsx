import React, {useCallback, useRef, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import BottomSheet from '@gorhom/bottom-sheet';
import ReanimatedSwipeable, {
  SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import {RootStackParams} from '../navigation/RootNavigator';

type Props = StackScreenProps<RootStackParams, 'RecordingFlow'>;

interface DialogueItem {
  id: string;
  label: string;
  duration: string;
}

const INITIAL_DIALOGUES: DialogueItem[] = Array.from({length: 3}, (_, i) => ({
  id: `dialogue-${i}`,
  label: `Recording Session ${i + 1}`,
  duration: `0:${String(30 + i * 15).padStart(2, '0')}`,
}));

export function RecordingFlowScreen({navigation}: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const [dialogues, setDialogues] = useState<DialogueItem[]>(INITIAL_DIALOGUES);
  const [isRecording, setIsRecording] = useState(false);
  const [showSheet, setShowSheet] = useState(true);
  const nextId = useRef(INITIAL_DIALOGUES.length);

  const handleContinuePress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleStartRecording = useCallback(() => {
    setIsRecording(true);
    sheetRef.current?.snapToIndex(0);
  }, []);

  const handleStopRecording = useCallback(() => {
    setIsRecording(false);
    const newId = nextId.current++;
    setDialogues(prev => [
      {
        id: `dialogue-${newId}`,
        label: `Recording Session ${newId + 1}`,
        duration: `0:${String(Math.floor(Math.random() * 60) + 10).padStart(2, '0')}`,
      },
      ...prev,
    ]);
    sheetRef.current?.snapToIndex(1);
  }, []);

  const handleRapidAdd = useCallback(() => {
    const batch: DialogueItem[] = [];
    for (let i = 0; i < 5; i++) {
      const newId = nextId.current++;
      batch.push({
        id: `dialogue-${newId}`,
        label: `Recording Session ${newId + 1}`,
        duration: `0:${String(Math.floor(Math.random() * 60) + 10).padStart(2, '0')}`,
      });
    }
    sheetRef.current?.snapToIndex(0);
    setDialogues(prev => [...batch, ...prev]);
    setTimeout(() => {
      sheetRef.current?.snapToIndex(1);
    }, 50);
  }, []);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinuePress}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, handleContinuePress]);

  const renderSwipeableRow = useCallback(
    ({item}: {item: DialogueItem}) => (
      <SwipeableDialogueRow
        duration={item.duration}
        id={item.id}
        label={item.label}
        onDelete={() => {
          setDialogues(prev => prev.filter(d => d.id !== item.id));
        }}
      />
    ),
    [],
  );

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.container}>
      <View style={styles.listContainer}>
        <FlatList
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          data={dialogues}
          keyExtractor={item => item.id}
          renderItem={renderSwipeableRow}
          style={styles.list}
        />
        {showSheet && (
          <BottomSheet
            ref={sheetRef}
            enableContentPanningGesture={false}
            handleIndicatorStyle={styles.sheetHandle}
            index={1}
            snapPoints={['5%', '100%']}>
            <View style={styles.sheetContent}>
              <Text style={styles.sheetTitle}>Script Editor</Text>
              <Text style={styles.sheetBody}>
                Simulates a rich text editor inside a draggable bottom sheet.
              </Text>
            </View>
          </BottomSheet>
        )}
      </View>

      <View style={styles.recordingControls}>
        <TouchableOpacity
          style={styles.toggleSheetButton}
          onPress={() => setShowSheet(s => !s)}>
          <Text style={styles.buttonText}>
            {showSheet ? 'Hide Sheet' : 'Show Sheet'}
          </Text>
        </TouchableOpacity>

        {!isRecording ? (
          <TouchableOpacity
            style={styles.recordButton}
            onPress={handleStartRecording}>
            <Text style={styles.buttonText}>⏺ Start Recording</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.recordButton, styles.stopButton]}
            onPress={handleStopRecording}>
            <Text style={styles.buttonText}>⏹ Stop (adds row)</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.rapidButton} onPress={handleRapidAdd}>
          <Text style={styles.buttonText}>⚡ Rapid Add 5 Rows</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function SwipeableDialogueRow({
  label,
  duration,
  onDelete,
}: {
  id: string;
  label: string;
  duration: string;
  onDelete: () => void;
}) {
  const swipeableRef = useRef<SwipeableMethods>(null);

  return (
    <ReanimatedSwipeable
      ref={swipeableRef}
      friction={1}
      renderLeftActions={() => (
        <View style={styles.leftAction}>
          <Text style={styles.actionText}>Archive</Text>
        </View>
      )}
      renderRightActions={() => (
        <TouchableOpacity style={styles.deleteAction} onPress={onDelete}>
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      )}
      onSwipeableOpen={() => {
        onDelete();
        swipeableRef.current?.close();
      }}>
      <View style={styles.row}>
        <View style={styles.rowInfo}>
          <Text style={styles.rowLabel}>{label}</Text>
          <Text style={styles.rowDuration}>{duration}</Text>
        </View>
        <Text style={styles.rowChevron}>›</Text>
      </View>
    </ReanimatedSwipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  listContainer: {
    flex: 1,
    flexDirection: 'column',
    paddingTop: 20,
  },
  continueButton: {
    marginRight: 16,
  },
  continueText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#c6c6c8',
    marginLeft: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowInfo: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  rowDuration: {
    fontSize: 13,
    color: '#8e8e93',
    marginTop: 2,
  },
  rowChevron: {
    fontSize: 20,
    color: '#c7c7cc',
  },
  deleteAction: {
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
  },
  leftAction: {
    backgroundColor: '#5856d6',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  sheetContent: {
    flex: 1,
    padding: 20,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 10,
  },
  sheetBody: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
  sheetHandle: {
    backgroundColor: '#c7c7cc',
    width: 35,
  },
  recordingControls: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#c6c6c8',
    gap: 8,
  },
  recordButton: {
    backgroundColor: '#ff3b30',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  stopButton: {
    backgroundColor: '#34c759',
  },
  rapidButton: {
    backgroundColor: '#ff9500',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  toggleSheetButton: {
    backgroundColor: '#5856d6',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
